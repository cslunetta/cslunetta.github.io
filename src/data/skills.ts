// Grouped skills list (#56). Edit this file to change what shows on the site.
export const skillGroups: { name: string; items: string[] }[] = [
  { name: 'Languages', items: ['C#', 'SQL', 'JavaScript', 'HTML', 'CSS'] },
  {
    name: '.NET and backend',
    items: ['.NET', 'ASP.NET Core', 'Web API / REST', 'Entity Framework Core', 'xUnit', 'Moq'],
  },
  {
    name: 'Cloud and data',
    items: ['Azure Functions', 'Azure AI Search', 'Azure Service Bus', 'Entra ID / Azure AD B2C', 'SQL Server', 'Power BI Embedded'],
  },
  { name: 'Front end', items: ['Blazor', 'MudBlazor', 'Telerik UI for Blazor', 'React', 'Bootstrap'] },
  { name: 'Tools and practices', items: ['Azure DevOps', 'Git and GitHub', 'Visual Studio', 'VS Code', 'Agile / Scrum (PSM I)'] },
];
