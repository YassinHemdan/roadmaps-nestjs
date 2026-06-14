import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RoadmapsModule } from '../roadmaps/roadmaps.module';
import { TopicsController } from './topics.controller';
import { TopicsRepository } from './repositories/topics.repository';
import { Topic, TopicSchema } from './schemas/topic.schema';
import { TopicsService } from './topics.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Topic.name, schema: TopicSchema }]),
    RoadmapsModule,
  ],
  controllers: [TopicsController],
  providers: [TopicsService, TopicsRepository],
})
export class TopicsModule {}
