import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';
import { TopicType } from '../enums/topic-type.enum';
import { ChildTopic, ChildTopicSchema } from './child-topic.schema';
import { Position, PositionSchema } from './position.schema';
import { Resource, ResourceSchema } from './resource.schema';

export type TopicDocument = HydratedDocument<Topic>;

@Schema({
  collection: 'topics',
  timestamps: true,
  toJSON: {
    virtuals: true,
    versionKey: false,
    transform: (_, ret) => {
      delete ret._id;
    },
  },
})
export class Topic {
  @Prop({
    required: true,
    unique: true,
    index: true,
    trim: true,
  })
  id: string;

  @Prop({
    required: true,
    trim: true,
  })
  name: string;

  @Prop({
    required: true,
    trim: true,
  })
  label: string;

  @Prop({
    required: true,
    trim: true,
  })
  description: string;

  @Prop({
    required: true,
    enum: TopicType,
  })
  type: TopicType;

  @Prop({
    required: true,
    index: true,
    trim: true,
  })
  roadmapId: string;

  @Prop({
    type: PositionSchema,
    required: true,
  })
  position: Position;

  @Prop({
    type: [ResourceSchema],
    default: [],
  })
  resources: Resource[];

  @Prop({
    type: [ChildTopicSchema],
    default: [],
  })
  childTopics: ChildTopic[];
}

export const TopicSchema = SchemaFactory.createForClass(Topic);
