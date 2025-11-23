import { ContentKey } from "../../../../entities/ContentKey";

export interface IContentService {
  getContent<T>(key: ContentKey): T | undefined;
}
