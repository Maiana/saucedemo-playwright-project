import process from 'node:process';
import type { FullResult, Reporter, Suite, TestCase, TestResult } from '@playwright/test/reporter';

export default class SlackReporter implements Reporter {
  private totalTests = 0;
  private passedTests = 0;
  private failedTests = 0;
  private skippedTests = 0;
  private failures: Array<{ title: string; error: string }> = [];

  onBegin(_config: unknown, suite: Suite): void {
    this.totalTests = suite.allTests().length;
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    if (result.status === 'passed') {
      this.passedTests += 1;
      return;
    }

    if (result.status === 'failed') {
      this.failedTests += 1;
      const errorMessage = result.errors[0]?.message?.split('\n')[0] ?? 'No error details provided.';
      this.failures.push({
        title: `${test.title} (${test.location?.file ?? 'unknown file'})`,
        error: errorMessage,
      });
      return;
    }

    if (result.status === 'skipped') {
      this.skippedTests += 1;
    }
  }

  async onEnd(result: FullResult): Promise<void> {
    if (!this.shouldSendSlackNotification()) {
      return;
    }

    const repository = process.env.GITHUB_REPOSITORY ?? 'local';
    const branch = process.env.GITHUB_REF_NAME ?? process.env.GITHUB_REF ?? 'local';
    const runUrl = process.env.GITHUB_SERVER_URL && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
      ? `${process.env.GITHUB_SERVER_URL}/${process.env.GITHUB_REPOSITORY}/actions/runs/${process.env.GITHUB_RUN_ID}`
      : '';

    const summaryLines = [
      `*Playwright CI run*`,
      `Repository: ${repository}`,
      `Branch: ${branch}`,
      `Status: ${result.status === 'passed' ? '✅ Passed' : '❌ Failed'}`,
      `Tests: ${this.totalTests} total • ${this.passedTests} passed • ${this.failedTests} failed • ${this.skippedTests} skipped`,
    ];

    if (runUrl) {
      summaryLines.push(`Run: ${runUrl}`);
    }

    const message = result.status === 'passed'
      ? `${summaryLines.join('\n')}\nAll the tests have passed!`
      : `${summaryLines.join('\n')}\nFailed tests:\n${this.failures
          .slice(0, 5)
          .map((failure) => `• ${failure.title}\n  ${failure.error}`)
          .join('\n')}`;

    await this.sendSlackMessage(message);
  }

  private shouldSendSlackNotification(): boolean {
    return Boolean(process.env.SLACK_WEBHOOK_URL) && (process.env.CI === 'true' || process.env.CI === undefined);
  }

  private async sendSlackMessage(text: string): Promise<void> {
    const webhookUrl = process.env.SLACK_WEBHOOK_URL;
    if (!webhookUrl) {
      return;
    }

    try {
      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text,
          mrkdwn: true,
        }),
      });

      if (!response.ok) {
        console.error(`Slack notification failed: ${response.status} ${response.statusText}`);
      }
    } catch (error) {
      console.error('Slack notification error:', error);
    }
  }
}
