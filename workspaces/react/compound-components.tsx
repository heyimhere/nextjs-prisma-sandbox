// EXERCISE: Compound components
// ─────────────────────────────────────────────────────────────────────────────
// Build a Tabs component system:
//   <Tabs defaultTab="a">
//     <Tabs.List>
//       <Tabs.Tab id="a">Tab A</Tabs.Tab>
//       <Tabs.Tab id="b">Tab B</Tabs.Tab>
//     </Tabs.List>
//     <Tabs.Panel id="a">Content A</Tabs.Panel>
//     <Tabs.Panel id="b">Content B</Tabs.Panel>
//   </Tabs>
//
// KEY CONCEPT: sub-components share state through Context — no prop drilling
// HINT: Attach sub-components as properties: Tabs.List = TabsList
// ─────────────────────────────────────────────────────────────────────────────

'use client';
import React, { createContext, useContext, useState } from 'react';

// TODO: Create TabsContext — holds { activeTab, setActiveTab }

// TODO: Build Tabs — holds state, provides context, renders children
function Tabs({ defaultTab, children }: { defaultTab: string; children: React.ReactNode }) {
  // TODO
  return <div>{children}</div>;
}

// TODO: Build TabsList
function TabsList({ children }: { children: React.ReactNode }) {
  return <div className="flex gap-1 border-b border-white/10 mb-4">{children}</div>;
}

// TODO: Build Tab — reads context, applies active styling
function Tab({ id, children }: { id: string; children: React.ReactNode }) {
  // const { activeTab, setActiveTab } = useContext(TabsContext)
  // const isActive = activeTab === id
  return (
    <button className="px-4 py-2 text-sm text-[#8888aa]">
      {children}
    </button>
  );
}

// TODO: Build Panel — only renders when its id matches activeTab
function TabsPanel({ id, children }: { id: string; children: React.ReactNode }) {
  // const { activeTab } = useContext(TabsContext)
  // if (activeTab !== id) return null
  return <div>{children}</div>;
}

// TODO: Implement the context and logic, then wire up the sub-components
// After implementing, these Object.assign calls will work correctly:
const TabsWithSubs = Object.assign(Tabs, {
  List: TabsList,
  Tab,
  Panel: TabsPanel,
});

export default function TabsDemo() {
  // Use TabsWithSubs in the demo once you've implemented the logic:
  // const Tabs = TabsWithSubs
  return (
    <div className="p-8">
      <TabsWithSubs defaultTab="one">
        <TabsWithSubs.List>
          <TabsWithSubs.Tab id="one">Overview</TabsWithSubs.Tab>
          <TabsWithSubs.Tab id="two">Details</TabsWithSubs.Tab>
          <TabsWithSubs.Tab id="three">History</TabsWithSubs.Tab>
        </TabsWithSubs.List>
        <TabsWithSubs.Panel id="one">Overview content goes here.</TabsWithSubs.Panel>
        <TabsWithSubs.Panel id="two">Details content goes here.</TabsWithSubs.Panel>
        <TabsWithSubs.Panel id="three">History content goes here.</TabsWithSubs.Panel>
      </TabsWithSubs>
    </div>
  );
}
