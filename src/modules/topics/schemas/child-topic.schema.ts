import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { TopicType } from '../enums/topic-type.enum';

@Schema({ _id: false })
export class ChildTopic {
  @Prop({
    required: true,
    trim: true,
  })
  targetId: string;

  @Prop({
    required: true,
    enum: TopicType,
  })
  relation: TopicType;
}

export const ChildTopicSchema = SchemaFactory.createForClass(ChildTopic);
