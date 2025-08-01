import "reflect-metadata";
import { Container } from "inversify";
import { DocumentVersionService } from "@/app/services/document-version/document-version.service";
import { DocumentService } from "@/app/services/document/document.service";
import { AuthService } from "@/app/services/auth/auth.service";

const container = new Container();

container.bind(DocumentService).toSelf().inSingletonScope();
container.bind(DocumentVersionService).toSelf().inSingletonScope();
container.bind(AuthService).toSelf().inSingletonScope();

export default container;
