import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

@Schema({
  collection: 'roadmaps',
  timestamps: true,
  toJSON: {
    virtuals: true,
    versionKey: false,
    transform: (_, ret) => {
      delete ret._id;
    },
  },
})
export class Roadmap {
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
}

export type RoadmapDocument = HydratedDocument<Roadmap>;
export const RoadmapSchema = SchemaFactory.createForClass(Roadmap);
