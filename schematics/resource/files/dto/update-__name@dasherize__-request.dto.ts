import { Create<%= classify(name) %>RequestDto } from "./create-<%= dasherize(name) %>-request.dto";

export class Update<%= classify(name) %>RequestDto extends Create<%= classify(name) %>RequestDto{};