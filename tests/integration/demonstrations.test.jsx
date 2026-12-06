import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import HeroWorkflowVisual from '@/components/hero/HeroWorkflowVisual';
import AgentWorkflow from '@/components/demonstrations/AgentWorkflow';

describe('Product workflow visualizations', () => {
  it('presents the four-stage workflow without rendering a terminal simulator', () => {
    const { container } = render(<HeroWorkflowVisual />);

    expect(screen.getByRole('region', { name: /M31A workflow overview/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Understand the codebase/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Verify and checkpoint/i })).toBeInTheDocument();
    expect(screen.getByText(/Reviewable diffs/i)).toBeInTheDocument();
    expect(container.querySelector('.terminal-window')).toBeNull();
  });

  it('navigates through steps in AgentWorkflow and updates technical details', () => {
    render(<AgentWorkflow />);

    expect(screen.getByText(/Phase 01/i)).toBeInTheDocument();
    expect(screen.getByText(/Module: @m31a\/cli/i)).toBeInTheDocument();

    const planningBtn = screen.getByRole('button', { name: /03 Planning/i });
    planningBtn.click();

    expect(screen.getByText(/Phase 03/i)).toBeInTheDocument();
    expect(screen.getByText(/Plan Mode · NVIDIA NIM/i)).toBeInTheDocument();
  });
});
