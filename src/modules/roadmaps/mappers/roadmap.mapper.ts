import { Roadmap } from '../schemas/roadmap.schema';
import { RoadmapResponseDto } from '../dtos/response/roadmap-response.dto';

type RoadmapLike = Roadmap & {
  createdAt?: Date | string;
  updatedAt?: Date | string;
};

export class RoadmapMapper {
  static toResponseDto(roadmap: RoadmapLike): RoadmapResponseDto {
    return {
      id: roadmap.id,
      name: roadmap.name,

      createdAt: roadmap.createdAt
        ? new Date(roadmap.createdAt).toISOString()
        : undefined,

      updatedAt: roadmap.updatedAt
        ? new Date(roadmap.updatedAt).toISOString()
        : undefined,
    };
  }

  static toResponseDtoList(roadmaps: RoadmapLike[]): RoadmapResponseDto[] {
    return roadmaps.map((roadmap) => this.toResponseDto(roadmap));
  }
}
