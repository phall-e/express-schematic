import { Router } from "express";
import { <%= classify(name) %>Controller } from "./<%= dasherize(name) %>.controller";

const <%= camelize(name) %>Router = Router();

<%= camelize(name) %>Router.post('/', <%= classify(name) %>Controller.create);
<%= camelize(name) %>Router.get('/', <%= classify(name) %>Controller.findAll);
<%= camelize(name) %>Router.get('/:id', <%= classify(name) %>Controller.findOne);
<%= camelize(name) %>Router.put('/:id', <%= classify(name) %>Controller.update);
<%= camelize(name) %>Router.delete('/:id', <%= classify(name) %>Controller.delete);

export default <%=camelize(name) %>Router;