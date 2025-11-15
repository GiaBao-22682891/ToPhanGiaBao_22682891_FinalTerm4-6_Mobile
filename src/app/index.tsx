import { initTable } from "@/db/db";
import { Link, Redirect, Stack } from "expo-router";
import React from "react";

export default function Page() {
  return (
    <Redirect href={"/home"}></Redirect>
  );
}
