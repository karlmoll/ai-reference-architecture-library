module.exports = {
    docs: [
        {
            type: 'doc',
            id: 'index',
            label: 'Home',
        },
        {
            type: 'category',
            label: 'Nodes',
            items: [
                'nodes/maestro-threat-model',
                'nodes/user-interaction-layer',
                'nodes/agent-gateway-layer',
                'nodes/agent-layer',
                'nodes/knowledge-layer',
                'nodes/llm-layer',
                'nodes/mcp-layer',
                'nodes/evaluation-layer',
                'nodes/observability-layer',
                'nodes/T1',
                'nodes/T2',
                'nodes/T3',
                'nodes/T4',
                'nodes/T5',
                'nodes/T6',
                'nodes/T7',
                'nodes/T8',
                'nodes/T9',
                'nodes/T10',
                'nodes/T11',
                'nodes/T12',
                'nodes/T13',
                'nodes/T14',
                'nodes/T15',
                'nodes/T16',
                'nodes/T17',
                'nodes/T18',
                'nodes/T19',
                'nodes/T20',
                'nodes/T21',
                'nodes/T22',
                'nodes/T23',
                'nodes/T24'
            ],
        },
        {
            type: 'category',
            label: 'Relationships',
            items: [
                'relationships/rel-threat-model-composed-of-layers',
                'relationships/rel-user-interaction-threats',
                'relationships/rel-agent-gateway-threats',
                'relationships/rel-agent-layer-threats',
                'relationships/rel-knowledge-layer-threats',
                'relationships/rel-llm-layer-threats',
                'relationships/rel-mcp-layer-threats',
                'relationships/rel-evaluation-layer-threats',
                'relationships/rel-observability-layer-threats'
            ],
        },
        {
            type: 'category',
            label: 'Flows',
            items: [
                'flows/layered-threat-analysis-flow'
            ],
        },
    ],
};

