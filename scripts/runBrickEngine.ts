import 'dotenv/config';
import { runBrickEngineCycle } from '../server/brickEngine';

async function main() {
  const evolve = process.argv.includes('--evolve') || true;
  console.log('[Brick Engine] Starting scheduled fetch & chapter growth cycle...');
  const snapshot = await runBrickEngineCycle({
    forceRefresh: true,
    evolveChapters: evolve,
  });
  console.log(
    `[Brick Engine] Complete: ${snapshot.articles.length} articles, ${snapshot.jobs.length} jobs, ${snapshot.tools.length} tools, StoreSync@${snapshot.storesync?.latestCommitSha || 'seed'}, ${snapshot.chapterUpdates.length} chapter updates, ${snapshot.setupGrowth.length} setup growth options (gistConfigured=${snapshot.gistConfigured}).`
  );
}

main().catch((err) => {
  console.error('[Brick Engine] Cycle failed:', err);
  process.exit(1);
});
