import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, QueryFilter } from 'mongoose';
import { CreateTopicDto } from '../dtos/request/create-topic.dto';
import { Topic, TopicDocument } from '../schemas/topic.schema';

@Injectable()
export class TopicsRepository {
  constructor(
    @InjectModel(Topic.name)
    private readonly topicModel: Model<TopicDocument>,
  ) {}

  async create(createTopicDto: CreateTopicDto): Promise<Topic> {
    const createdTopic = new this.topicModel({
      ...createTopicDto,
      resources: createTopicDto.resources ?? [],
      childTopics: createTopicDto.childTopics ?? [],
    });

    return createdTopic.save();
  }

  async findAll(filter: QueryFilter<TopicDocument> = {}): Promise<Topic[]> {
    return this.topicModel.find(filter).exec();
  }

  async findById(id: string): Promise<Topic | null> {
    return this.topicModel.findOne({ id }).exec();
  }

  async existsById(id: string): Promise<boolean> {
    const topic = await this.topicModel.exists({ id });
    return !!topic;
  }
}
