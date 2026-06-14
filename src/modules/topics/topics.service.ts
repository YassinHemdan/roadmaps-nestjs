import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { RoadmapsRepository } from '../roadmaps/repositories/roadmaps.repository';
import { CreateTopicDto } from './dtos/request/create-topic.dto';
import { QueryTopicsDto } from './dtos/request/query-topics.dto';
import { TopicsRepository } from './repositories/topics.repository';
import { Topic } from './schemas/topic.schema';

@Injectable()
export class TopicsService {
  constructor(
    private readonly topicsRepository: TopicsRepository,
    private readonly roadmapsRepository: RoadmapsRepository,
  ) {}

  async create(createTopicDto: CreateTopicDto): Promise<Topic> {
    const topicExists = await this.topicsRepository.existsById(
      createTopicDto.id,
    );

    if (topicExists) {
      throw new ConflictException(
        `Topic with ID ${createTopicDto.id} already exists`,
      );
    }

    const roadmapExists = await this.roadmapsRepository.existsById(
      createTopicDto.roadmapId,
    );

    if (!roadmapExists) {
      throw new NotFoundException(
        `Roadmap with ID ${createTopicDto.roadmapId} not found`,
      );
    }

    return this.topicsRepository.create(createTopicDto);
  }

  async findAll(query: QueryTopicsDto): Promise<Topic[]> {
    const filter: Record<string, string> = {};

    if (query.roadmapId) {
      filter.roadmapId = query.roadmapId;
    }

    if (query.type) {
      filter.type = query.type;
    }

    return this.topicsRepository.findAll(filter);
  }

  async findOne(id: string): Promise<Topic> {
    const topic = await this.topicsRepository.findById(id);

    if (!topic) {
      throw new NotFoundException(`Topic with ID ${id} not found`);
    }

    return topic;
  }
}
