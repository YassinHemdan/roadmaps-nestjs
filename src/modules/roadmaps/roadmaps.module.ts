import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { RoadmapsController } from './roadmaps.controller';
import { RoadmapsService } from './roadmaps.service';
import { RoadmapsRepository } from './repositories/roadmaps.repository';
import { Roadmap, RoadmapSchema } from './schemas/roadmap.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Roadmap.name, schema: RoadmapSchema }]),
  ],
  controllers: [RoadmapsController],
  providers: [RoadmapsService, RoadmapsRepository],
  exports: [RoadmapsRepository], // it will be used in the Topics module
})
export class RoadmapsModule {}
