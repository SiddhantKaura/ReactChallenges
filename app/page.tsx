"use client";
import { AutoComplete } from "./challenges/AutoComplete/AutoComplete";
import { Consumer } from "./challenges/ToastNotification/Consumer";
import { ToastContainer } from "./challenges/ToastNotification/ToastContainer";
import { VirtualizedList } from "./challenges/Virtualization/VirtualizedList";

export default function Home() {
  return (
    <>
      {/* <AutoComplete /> */}
      {/* <VirtualizedList /> */}
      <Consumer />
      <ToastContainer />
    </>
  );
}
