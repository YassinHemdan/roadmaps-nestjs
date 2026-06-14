import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateRoadmapDto } from './dtos/request/create-roadmap.dto';
import { RoadmapsRepository } from './repositories/roadmaps.repository';
import { Roadmap } from './schemas/roadmap.schema';

@Injectable()
export class RoadmapsService {
  constructor(private readonly roadmapsRepository: RoadmapsRepository) {}

  async create(createRoadmapDto: CreateRoadmapDto): Promise<Roadmap> {
    const roadmapExists = await this.roadmapsRepository.existsById(
      createRoadmapDto.id,
    );

    if (roadmapExists) {
      throw new ConflictException(
        `Roadmap with ID ${createRoadmapDto.id} already exists`,
      );
    }

    return this.roadmapsRepository.create(createRoadmapDto);
  }

  async findAll(): Promise<Roadmap[]> {
    return this.roadmapsRepository.findAll();
  }

  async findOne(id: string): Promise<Roadmap> {
    const roadmap = await this.roadmapsRepository.findById(id);

    if (!roadmap) {
      throw new NotFoundException(`Roadmap with ID ${id} not found`);
    }

    return roadmap;
  }
}
