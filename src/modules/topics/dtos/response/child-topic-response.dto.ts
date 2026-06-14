import { ApiProperty } from '@nestjs/swagger';
import { TopicType } from '../../enums/topic-type.enum';

export class ChildTopicResponseDto {
  @ApiProperty({
    example: 'css-basics',
    description: 'ID of the child or related target topic.',
  })
  targetId: string;

  @ApiProperty({
    enum: TopicType,
    example: TopicType.SUBTOPIC,
    description:
      'Relationship type between the current topic and the target topic.',
  })
  relation: TopicType;
}
