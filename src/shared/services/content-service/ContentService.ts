import { content } from "../../../data/content";
import { ContentKey } from "../../../entities/ContentKey";
import { IContentService } from "./interface/IContentService";

export class ContentService implements IContentService {
  getContent<T>(key: ContentKey): T | undefined {
    return content[key] as T;
  }
}
