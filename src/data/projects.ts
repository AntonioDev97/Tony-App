import { IProjectItem } from '@/interfaces/project.interface';

// Shared by /projects (full list) and /about (featured selection)
export const projects: IProjectItem[] = [
    {
        title: 'OIC Platform',
        description: "Web Application for IBM’s Open Innovation Community that connects multidisciplinary talent to drive high-impact initiatives and innovation projects at global scale efficiently.",
        highlights: ['5 legacy apps → 1', '50K+ weekly users', '6.5x faster load times'],
        stack: ['JavaScript', 'React', 'NextJs', 'Node', 'TypeScript', 'GraphQL', 'MongoDB', 'Jest', 'watsonx', 'IBMCloud'],
        link: '/projects/oic',
        imgUrl: '/assets/images/projects/oic/thumb.gif',
    },
    {
        title: 'Emailer App',
        description: "IBM email platform that manages templates, audience segmentation and distribution logic, with interactive performance metrics for deliveries, opens and clicks.",
        highlights: ['500K+ emails / month', 'Open & click metrics', 'Automated CI/CD'],
        stack: ['JavaScript', 'TypeScript', 'React', 'Node', 'MongoDB', 'Jest', 'SendGrid', 'IBMEventNotifications', 'watsonxAgent', 'IBMCloud', 'Cirrus'],
        imgUrl: '/assets/images/projects/emailer/thumb.svg',
    },
    {
        title: 'Restaurant Manager',
        description: "Large-scale platform built at Softtek for Tim Hortons and Burger King that manages operations, inventory, logistics, equipment, personnel and products on a cloud architecture with queue-based processing.",
        highlights: ['Tim Hortons & Burger King', 'Hierarchical RBAC', 'AWS serverless'],
        stack: ['JavaScript', 'TypeScript', 'React', 'Node', 'MongoDB', 'Jest', 'AWS', 'Serverless', 'Redis'],
        imgUrl: '/assets/images/projects/restaurant/thumb.svg',
    },
    {
        title: 'Football Data Management System',
        description: "Platform built at Golstats for the FIFA World Cup Qatar 2022 that manages teams, players, scouting, coaches, evaluations and transfers, with complex role hierarchies on a microservices architecture.",
        highlights: ['FIFA World Cup Qatar 2022', 'Microservices', 'Tech lead'],
        stack: ['JavaScript', 'TypeScript', 'Vue', 'Node', 'Express', 'MongoDB', 'Jest', 'Figma', 'Azure'],
        imgUrl: '/assets/images/projects/fdms/thumb.svg',
    },
];

export interface IClient {
    name: string;
    logo: string;
    width: number;
    height: number;
}

// Companies and brands I have built software for (logos in /public/assets/images/logos)
export const clients: IClient[] = [
    { name: 'IBM', logo: '/assets/images/logos/ibm.png', width: 4464, height: 1944 },
    { name: 'Softtek', logo: '/assets/images/logos/softtek.png', width: 4167, height: 2250 },
    { name: 'Burger King', logo: '/assets/images/logos/clients/burgerking.svg', width: 64, height: 64 },
    { name: 'Tim Hortons', logo: '/assets/images/logos/clients/timhortons.svg', width: 300, height: 65 },
    { name: 'Golstats', logo: '/assets/images/logos/clients/golstats.png', width: 700, height: 190 },
    { name: 'World Cup Qatar 2022', logo: '/assets/images/logos/clients/qatar2022.svg', width: 240, height: 80 },
    { name: 'Farmacias Guadalajara', logo: '/assets/images/logos/fg.png', width: 600, height: 162 },
];
