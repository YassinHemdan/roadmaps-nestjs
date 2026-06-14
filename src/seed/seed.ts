import { NestFactory } from '@nestjs/core';
import { ConflictException, NotFoundException } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { AppModule } from '../app.module';
import { RoadmapsService } from '../modules/roadmaps/roadmaps.service';
import { TopicsService } from '../modules/topics/topics.service';
import { CreateRoadmapDto } from '../modules/roadmaps/dtos/request/create-roadmap.dto';
import { CreateTopicDto } from '../modules/topics/dtos/request/create-topic.dto';

const DATA_DIR = path.join(__dirname, '../../data');

function readJson<T>(filename: string): T {
  return JSON.parse(
    fs.readFileSync(path.join(DATA_DIR, filename), 'utf-8'),
  ) as T;
}

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

async function seedRoadmaps(
  service: RoadmapsService,
  roadmaps: CreateRoadmapDto[],
): Promise<void> {
  let created = 0;
  let skipped = 0;

  for (const roadmap of roadmaps) {
    try {
      await service.create(roadmap);
      created++;
    } catch (error) {
      if (error instanceof ConflictException) {
        skipped++;
      } else {
        throw error;
      }
    }
  }

  console.log(`Roadmaps: ${created} created, ${skipped} already existed`);
}

async function seedTopics(
  service: TopicsService,
  topics: CreateTopicDto[],
): Promise<void> {
  let created = 0;
  let skippedExisting = 0;
  let skippedMissingRoadmap = 0;
  const missingRoadmapIds = new Set<string>();

  for (const [index, topic] of topics.entries()) {
    try {
      await service.create(topic);
      created++;
    } catch (error) {
      if (error instanceof ConflictException) {
        skippedExisting++;
      } else if (error instanceof NotFoundException) {
        skippedMissingRoadmap++;
        missingRoadmapIds.add(topic.roadmapId);
      } else {
        console.error(
          `Failed on topic "${topic.id}" (#${index}): ${errorMessage(error)}`,
        );
        throw error;
      }
    }

    if ((index + 1) % 100 === 0) {
      console.log(`  ...${index + 1}/${topics.length} topics processed`);
    }
  }

  console.log(
    `Topics: ${created} created, ${skippedExisting} already existed, ${skippedMissingRoadmap} skipped (unknown roadmapId)`,
  );

  if (missingRoadmapIds.size > 0) {
    console.warn('Unrecognized roadmapId values:', [...missingRoadmapIds]);
  }
}

async function bootstrap(): Promise<void> {
  const app = await NestFactory.createApplicationContext(AppModule, {
    logger: ['warn', 'error'],
  });

  try {
    const roadmaps = readJson<CreateRoadmapDto[]>('roadmaps.json');
    const topics = readJson<CreateTopicDto[]>('topics.json');

    console.log(
      `Loaded ${roadmaps.length} roadmaps and ${topics.length} topics`,
    );

    console.log('Seeding roadmaps...');
    await seedRoadmaps(app.get(RoadmapsService), roadmaps);

    console.log('Seeding topics...');
    await seedTopics(app.get(TopicsService), topics);

    console.log('Done.');
  } finally {
    await app.close();
  }
}

bootstrap()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error('Seeding failed:', error);
    process.exit(1);
  });
