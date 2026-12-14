import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import HeroDemonstration from '@/components/hero/HeroDemonstration';
import HeroScene from '@/components/hero/HeroScene';
import AgentWorkflow from '@/components/demonstrations/AgentWorkflow';

describe('Interactive Product Demonstrations', () => {
  it('switches tabs in HeroDemonstration cleanly between modes', () => {
    render(<HeroDemonstration />);

    // Default mode is Interactive TUI
    expect(screen.getByRole('button', { name: /interactive tui/i })).toBeInTheDocument();
    expect(screen.getByText(/apply_patch/i)).toBeInTheDocument();

    // Headless mode
    const headlessBtn = screen.getByRole('button', { name: /headless & json/i });
    fireEvent.click(headlessBtn);
    expect(screen.getByText(/Headless run complete/i)).toBeInTheDocument();

    // Worktree and sandbox mode
    const isolationBtn = screen.getByRole('button', { name: /worktree & sandbox/i });
    fireEvent.click(isolationBtn);
    expect(screen.getByText(/Isolation boundaries active/i)).toBeInTheDocument();

    // Captured TUI screenshot
    const tuiBtn = screen.getByRole('button', { name: /captured tui/i });
    fireEvent.click(tuiBtn);
    expect(screen.getByAltText(/M31A Ink terminal UI preview/i)).toBeInTheDocument();

    // M31A Impact tab
    const impactBtn = screen.getByRole('button', { name: /m31a impact/i });
    fireEvent.click(impactBtn);
    expect(screen.getByText(/SemanticDependencyGraph/i)).toBeInTheDocument();

    // Telegram Remote tab
    const remoteBtn = screen.getByRole('button', { name: /telegram remote/i });
    fireEvent.click(remoteBtn);
    expect(screen.getByText(/Telegram Remote Assistant/i)).toBeInTheDocument();

    // Intro Video tab
    const videoBtn = screen.getByRole('button', { name: /intro video/i });
    fireEvent.click(videoBtn);
    expect(screen.getByLabelText(/M31A product walkthrough video/i)).toBeInTheDocument();
  });

  it('navigates through steps in AgentWorkflow and updates technical details', () => {
    render(<AgentWorkflow />);

    // Default step is User Intent
    expect(screen.getByText(/Phase 01/i)).toBeInTheDocument();
    expect(screen.getByText(/Module: @m31a\/cli/i)).toBeInTheDocument();

    // Click Planning step
    const planningBtn = screen.getByRole('button', { name: /03 Planning/i });
    fireEvent.click(planningBtn);

    expect(screen.getByText(/Phase 03/i)).toBeInTheDocument();
    expect(screen.getByText(/Plan Mode · NVIDIA NIM/i)).toBeInTheDocument();
  });

  it('switches views and cycles approval modes in HeroScene workbench', () => {
    render(<HeroScene />);

    // Default Start view modeled on upstream start-screen.png
    expect(screen.getByText(/What can I help you build today/i)).toBeInTheDocument();
    expect(screen.getByText(/\[auto-edit\]/i)).toBeInTheDocument();

    // Cycle approval mode via Shift+Tab switch button
    fireEvent.click(screen.getByRole('button', { name: /Shift\+Tab switch/i }));
    expect(screen.getByText(/\[plan · read-only\]/i)).toBeInTheDocument();

    // Switch to /impact view
    fireEvent.click(screen.getByRole('button', { name: /^\/impact$/i }));
    expect(screen.getByText(/SemanticDependencyGraph/i)).toBeInTheDocument();

    // Switch to /space view
    fireEvent.click(screen.getByRole('button', { name: /^\/space$/i }));
    expect(screen.getByText(/Engineering Workspace · \.m31a\/\.space\//i)).toBeInTheDocument();
  });
});
