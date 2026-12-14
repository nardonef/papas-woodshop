import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHeader } from "@/components/PageHeader";
import { TableBuilder } from "@/components/TableBuilder";

export const metadata: Metadata = { title: "Plan a table" };

export default function BuildPage() {
  return (
    <>
      <Nav />
      <main id="main">
        <PageHeader eyebrow="Plan a table" title="Plan the table that fits your room">
          Pick a style, set the size, and watch the drawing and seat count change. Send the plan to Papa when it looks right, and
          he&apos;ll firm everything up with you.
        </PageHeader>
        <TableBuilder />
      </main>
      <Footer />
    </>
  );
}
