// To Be DELETED, use only services

import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { CreateRoadmapDto } from '../dtos/request/create-roadmap.dto';
import { Roadmap, RoadmapDocument } from '../schemas/roadmap.schema';

@Injectable()
export class RoadmapsRepository {
  constructor(
    @InjectModel(Roadmap.name)
    private readonly roadmapModel: Model<RoadmapDocument>,
  ) {}

  async create(createRoadmapDto: CreateRoadmapDto): Promise<Roadmap> {
    const createdRoadmap = new this.roadmapModel(createRoadmapDto);
    return createdRoadmap.save();
  }

  async findAll(): Promise<Roadmap[]> {
    return this.roadmapModel.find().exec();
  }

  async findById(id: string): Promise<Roadmap | null> {
    return this.roadmapModel.findOne({ id }).exec();
  }

  async existsById(id: string): Promise<boolean> {
    const roadmap = await this.roadmapModel.exists({ id });
    return !!roadmap;
  }
}
