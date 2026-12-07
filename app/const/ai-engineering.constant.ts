export type WorkflowOwner = 'input' | 'human' | 'shared' | 'ai' | 'delivery';

export type WorkflowStep = {
    id: string;
    title: string;
    owner: WorkflowOwner;
    detail: string;
};

export const WORKFLOW_OWNER_LABEL: Record<WorkflowOwner, string> = {
    input: 'Client input',
    human: 'Human-led',
    shared: 'Human-directed, AI-executed',
    ai: 'AI-assisted',
    delivery: 'Delivery',
};

export const AI_ENGINEERING = {
    eyebrow: 'How I work',
    title: 'AI-Orchestrated Software Engineering',
    intro:
        'I am a software engineer who has adopted AI-orchestrated development, not just a prompt writer. I own the requirements, the plan, the context, the testing and the root cause analysis. AI agents implement the tasks I scope and delegate.',
    ownership:
        'AI handles delegated implementation tasks. I retain responsibility for architecture, technical decisions, validation, and delivery quality.',
    pillars: [
        {
            id: 'harness',
            letter: 'A',
            title: 'AI Harness Engineering',
            summary: 'A structured working environment, so AI output stays consistent with the system.',
            points: [
                'Establish structured project instructions and AI working environments.',
                'Define project-specific coding standards and architectural guidelines.',
                'Provide reusable instructions and implementation constraints.',
                'Keep AI-generated implementations consistent with the existing system architecture.',
            ],
        },
        {
            id: 'context',
            letter: 'B',
            title: 'Context Engineering',
            summary: 'Precise context for the agent, so it makes fewer wrong assumptions.',
            points: [
                'Understand existing application architecture and business logic.',
                'Identify module dependencies and relationships.',
                'Provide relevant technical documentation and context to AI agents.',
                'Reduce incorrect assumptions with precise implementation context.',
            ],
        },
        {
            id: 'agentic',
            letter: 'C',
            title: 'Agentic Development Workflow',
            summary: 'The plan comes first, and delegation follows it.',
            points: [
                'Translate client requirements into implementation plans.',
                'Break complex requirements into smaller implementation tasks.',
                'Identify affected modules and dependencies.',
                'Design the execution workflow before delegating implementation.',
                'Coordinate AI agents to implement the planned changes.',
            ],
        },
        {
            id: 'testing',
            letter: 'D',
            title: 'Human-Led Testing & Root Cause Analysis',
            summary: 'I validate every change personally and fix causes, not symptoms.',
            points: [
                'Personally validate AI-generated implementations.',
                'Test business scenarios and application behavior.',
                'Trace defects to the responsible modules.',
                'Identify underlying causes rather than only reporting symptoms.',
                'Give AI agents precise technical instructions for corrections.',
            ],
        },
        {
            id: 'debugging',
            letter: 'E',
            title: 'Multimodal AI-Assisted Debugging',
            summary: 'Screenshots, errors and context combined into targeted fixes.',
            points: [
                'Use screenshots to communicate UI/UX defects.',
                'Share error messages, technical explanations, and relevant implementation context.',
                'Guide AI agents toward specific corrections.',
                'Verify the corrected implementation through further testing.',
            ],
        },
    ],
    workflowIntro:
        'Testing and investigation stay with me. When a defect is found, the work goes through a correction loop until it passes validation.',
    workflowNote:
        'This is not an autonomous pipeline. Every AI-assisted step is scoped by a human plan and checked by a human test.',
    // Steps 1-8: the main flow.
    workflowMain: [
        {
            id: 'requirements',
            title: 'Client Requirements',
            owner: 'input',
            detail: 'Business needs and constraints from the client.',
        },
        {
            id: 'analysis',
            title: 'Requirement Analysis',
            owner: 'human',
            detail: 'Clarify scope, gaps and acceptance criteria.',
        },
        {
            id: 'investigation',
            title: 'Existing System Investigation',
            owner: 'human',
            detail: 'Find the affected modules and their dependencies.',
        },
        {
            id: 'context',
            title: 'Context Engineering & AI Harness Preparation',
            owner: 'human',
            detail: 'Prepare instructions, standards and relevant context.',
        },
        {
            id: 'planning',
            title: 'Implementation Planning',
            owner: 'human',
            detail: 'Break the work into small tasks and design the execution order.',
        },
        {
            id: 'orchestration',
            title: 'AI Agent Orchestration',
            owner: 'shared',
            detail: 'I direct the agents and delegate the planned tasks.',
        },
        {
            id: 'implementation',
            title: 'Code Implementation',
            owner: 'ai',
            detail: 'Agents implement the delegated tasks within the given constraints.',
        },
        {
            id: 'validation',
            title: 'Human Testing & Validation',
            owner: 'human',
            detail: 'I test business scenarios and application behavior myself.',
        },
    ] as WorkflowStep[],
    // Steps 9-11: only entered when validation finds defects.
    workflowLoop: {
        title: 'Defect correction loop',
        detail: 'Entered only when testing finds defects. Repeats until the change passes validation.',
        steps: [
            {
                id: 'rca',
                title: 'Root Cause Analysis (if defects exist)',
                owner: 'human',
                detail: 'Trace the defect to the responsible module and find the underlying cause.',
            },
            {
                id: 'feedback',
                title: 'Targeted AI Feedback',
                owner: 'shared',
                detail: 'Precise instructions, with screenshots, errors and context.',
            },
            {
                id: 'retest',
                title: 'Re-testing',
                owner: 'human',
                detail: 'Verify the correction and check for regressions.',
            },
        ] as WorkflowStep[],
        returnNote: 'Back to Human Testing & Validation (step 8) until it passes.',
    },
    workflowFinal: {
        id: 'delivery',
        title: 'Final Delivery',
        owner: 'delivery',
        detail: 'Validated work is delivered to the client.',
    } as WorkflowStep,
};
