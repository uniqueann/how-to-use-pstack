import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Callout } from 'fumadocs-ui/components/callout';
import { Card, Cards } from 'fumadocs-ui/components/card';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import type { MDXComponents } from 'mdx/types';
import { HarnessInstallGenerator } from '@/components/interactive/harness-install-generator';
import { PlaybookCheatsheet } from '@/components/interactive/playbook-cheatsheet';
import { ScenarioSkillPicker } from '@/components/interactive/scenario-skill-picker';
import { SetupBudgetSimulator } from '@/components/interactive/setup-budget-simulator';
import { SkillsCatalogExplorer } from '@/components/interactive/skills-catalog-explorer';
import { PrinciplesGrid } from '@/components/mdx/principles-grid';
import { SkillDetailList } from '@/components/mdx/skill-detail-list';

export function getMDXComponents(components?: MDXComponents): MDXComponents {
  return {
    ...defaultMdxComponents,
    Callout,
    Card,
    Cards,
    Step,
    Steps,
    Tab,
    Tabs,
    HarnessInstallGenerator,
    SetupBudgetSimulator,
    ScenarioSkillPicker,
    SkillsCatalogExplorer,
    PlaybookCheatsheet,
    SkillDetailList,
    PrinciplesGrid,
    ...components,
  };
}

export function useMDXComponents(components?: MDXComponents): MDXComponents {
  return getMDXComponents(components);
}
