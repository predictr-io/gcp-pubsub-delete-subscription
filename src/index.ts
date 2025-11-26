import * as core from '@actions/core';
import { PubSub } from '@google-cloud/pubsub';
import { deleteSubscription } from './pubsub';

async function run(): Promise<void> {
  try {
    // Get inputs
    const projectId = core.getInput('project-id', { required: true });
    const subscriptionName = core.getInput('subscription-name', { required: true });

    core.info('GCP Pub/Sub Delete Subscription');
    core.info(`Project ID: ${projectId}`);
    core.info(`Subscription: ${subscriptionName}`);

    // Create Pub/Sub client
    const pubsub = new PubSub({ projectId });

    // Delete subscription
    const result = await deleteSubscription(pubsub, subscriptionName);

    // Handle result
    if (!result.success) {
      throw new Error(result.error || 'Failed to delete subscription');
    }

    // Summary
    core.info('');
    core.info('='.repeat(50));
    core.info('Subscription deleted successfully');
    core.info('='.repeat(50));

  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    core.setFailed(errorMessage);
  }
}

run();
