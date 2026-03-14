export class Create<%= classify(name) %>RequestDto {
   <% fields.forEach(function(field){ %>
    <%= camelize(field) %>: string;
   <% }) %>
    
}