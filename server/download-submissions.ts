import fs from 'fs';
import path from 'path';
import AdmZip from 'adm-zip';
import { supabase } from './src/config/supabase';
import { env } from './src/config/env';

const BUCKET = env.SUPABASE_STORAGE_BUCKET;
const ROOT = 'codemerge-v2/round-1';
const ZIP_PATH = path.resolve('CodeMerge_V2_PPT_Submissions.zip');

const sleep = (ms: number) =>
  new Promise(resolve => setTimeout(resolve, ms));

function progressBar(current: number, total: number, width = 30) {
  const percentage = Math.round((current / total) * 100);
  const filled = Math.round((current / total) * width);
  const empty = width - filled;

  return `[${'█'.repeat(filled)}${'░'.repeat(empty)}] ${percentage}%`;
}

async function downloadWithRetry(
  filePath: string,
  retries = 3
): Promise<Buffer | null> {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const { data, error } = await supabase.storage
        .from(BUCKET)
        .download(filePath);

      if (error) {
        throw new Error(error.message);
      }

      if (!data) {
        throw new Error('No file data returned');
      }

      return Buffer.from(await data.arrayBuffer());
    } catch (error: any) {
      console.log(
        `   ⚠️ Attempt ${attempt}/${retries} failed: ${error.message}`
      );

      if (attempt < retries) {
        console.log('   ↻ Retrying in 2 seconds...');
        await sleep(2000);
      }
    }
  }

  return null;
}

async function main() {
  console.log(`Using bucket: ${BUCKET}\n`);

  const zip = new AdmZip();
  const failedFiles: string[] = [];

  const { data: folders, error: folderError } =
    await supabase.storage.from(BUCKET).list(ROOT);

  if (folderError) {
    throw new Error(
      `Failed to list submissions: ${folderError.message}`
    );
  }

  if (!folders || folders.length === 0) {
    console.log('No submissions found.');
    return;
  }

  console.log(`Found ${folders.length} submission folders.\n`);

  // Collect all files first
  const allFiles: {
    folder: string;
    file: string;
    path: string;
  }[] = [];

  for (const folder of folders) {
    if (!folder.name) continue;

    const folderPath = `${ROOT}/${folder.name}`;

    const { data: files, error: fileError } =
      await supabase.storage.from(BUCKET).list(folderPath);

    if (fileError) {
      console.error(
        `Failed to list ${folder.name}: ${fileError.message}`
      );
      continue;
    }

    for (const file of files ?? []) {
      if (!file.name) continue;

      allFiles.push({
        folder: folder.name,
        file: file.name,
        path: `${folderPath}/${file.name}`
      });
    }
  }

  const total = allFiles.length;

  console.log(`Found ${total} files to download.\n`);
  console.log(progressBar(0, total));
  console.log('');

  let completed = 0;

  for (const item of allFiles) {
    console.log(
      `📥 ${item.folder}/${item.file}`
    );

    const buffer = await downloadWithRetry(item.path);

    if (!buffer) {
      console.log(`   ❌ Failed after 3 attempts\n`);
      failedFiles.push(item.path);
    } else {
      zip.addFile(
        `${item.folder}/${item.file}`,
        buffer
      );

      completed++;

      process.stdout.write(
        `   ${progressBar(completed, total)}\n\n`
      );
    }

    await sleep(300);
  }

  console.log('\nCreating ZIP...');

  zip.writeZip(ZIP_PATH);

  console.log('\n========================================');
  console.log('✅ EXPORT COMPLETE');
  console.log('========================================');

  console.log(`Files: ${completed}/${total}`);

  console.log(
    `ZIP: ${ZIP_PATH}`
  );

  console.log(
    `Size: ${(fs.statSync(ZIP_PATH).size / 1024 / 1024).toFixed(2)} MB`
  );

  if (failedFiles.length > 0) {
    console.log('\n⚠️ FAILED FILES:');

    for (const file of failedFiles) {
      console.log(`- ${file}`);
    }

    console.log(
      `\n${failedFiles.length} file(s) were NOT included.`
    );
  } else {
    console.log('\n🎉 ALL FILES DOWNLOADED SUCCESSFULLY!');
  }
}

main().catch(error => {
  console.error('\n❌ Export failed:', error);
  process.exit(1);
});