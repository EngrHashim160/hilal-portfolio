"use client";

import { useState } from "react";
import { FiActivity, FiCheck, FiColumns, FiHeadphones, FiRepeat } from "react-icons/fi";
import styles from "./OperationsBoard.module.scss";

const workflows = [
  {
    name: "Sales pipeline", icon: FiColumns, description: "GoHighLevel funnel and checkout",
    stages: ["New inquiry", "Follow-up sent", "Checkout complete"],
    actions: ["Send follow-up", "Confirm checkout"],
    events: ["Website inquiry added to the pipeline.", "Follow-up sent with the next step.", "Checkout confirmed and opportunity updated."],
    example: "Digital product inquiry",
  },
  {
    name: "Member renewals", icon: FiRepeat, description: "Make.com and GoHighLevel workflow",
    stages: ["Renewal due", "Reminder sent", "Renewal recorded"],
    actions: ["Send reminder", "Record renewal"],
    events: ["Membership entered its renewal window.", "Renewal reminder sent to the member.", "Renewal status updated in the CRM."],
    example: "Annual membership",
  },
  {
    name: "Customer support", icon: FiHeadphones, description: "AI agent with CRM handoff",
    stages: ["Question received", "Order checked", "Assigned to a person"],
    actions: ["Check order status", "Hand off to support"],
    events: ["Customer asked about a delivery.", "Agent checked the order and shared its status.", "Conversation and order context handed to support."],
    example: "Delivery status request",
  },
];

export function OperationsBoard() {
  const [selected, setSelected] = useState(0);
  const [positions, setPositions] = useState([0, 0, 0]);
  const flow = workflows[selected];
  const stage = positions[selected];

  function advance() {
    setPositions((previous) => previous.map((position, index) =>
      index === selected ? (position + 1) % flow.stages.length : position
    ));
  }

  return (
    <section className={styles.board} aria-labelledby="board-heading">
      <div className={styles.top}>
        <div><FiActivity aria-hidden="true" /><h2 id="board-heading">Automation workspace</h2></div>
        <span>Interactive demo · Sample data</span>
      </div>
      <div className={styles.workspace}>
        <div className={styles.rail} role="group" aria-label="Choose a demo workflow">
          {workflows.map(({ name, icon: Icon }, index) => (
            <button key={name} type="button" aria-pressed={index === selected} onClick={() => setSelected(index)}>
              <Icon aria-hidden="true" />{name}
            </button>
          ))}
        </div>
        <div className={styles.content}>
          <div className={styles.heading}>
            <div><h3>{flow.name}</h3><p>{flow.description}</p></div>
            <button type="button" onClick={advance}>{flow.actions[stage] ?? "Reset example"}</button>
          </div>
          <ol className={styles.stages} aria-label="Workflow stages">
            {flow.stages.map((name, index) => (
              <li key={name} aria-current={stage === index ? "step" : undefined}>
                <span>{name}</span>
                {stage === index && <strong className={styles.record}><i aria-hidden="true" />{flow.example}</strong>}
              </li>
            ))}
          </ol>
          <div className={styles.activity} role="status">
            <span><FiCheck aria-hidden="true" /> Latest activity</span>
            <p>{flow.events[stage]}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
