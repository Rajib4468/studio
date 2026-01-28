import { Card, CardContent } from "@/components/ui/card";

export function DocxViewer() {
  return (
    <Card className="w-full max-w-4xl shadow-lg">
      <CardContent className="p-12 space-y-6 leading-relaxed">
        <h1 className="text-3xl font-bold font-headline border-b pb-2 mb-4">
          Sample Word Document
        </h1>
        <p>
          This is a simulation of a DOCX file viewer. The actual content of your file would be
          rendered here, preserving basic formatting like paragraphs, headings, and lists.
        </p>
        <h2 className="text-2xl font-bold font-headline pt-4">A Section Heading</h2>
        <p>
          Vivamus lacinia odio vitae vestibulum vestibulum. Cras venenatis euismod malesuada.
          Nullam ac erat ante. Pellentesque sed nisi sit amet velit consectetur rhoncus.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>This is a list item.</li>
          <li>Another list item to show formatting.</li>
          <li>And a third one for good measure.</li>
        </ul>
        <p>
          The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the lazy
          dog. The quick brown fox jumps over the lazy dog. The quick brown fox jumps over the
          lazy dog.
        </p>
      </CardContent>
    </Card>
  );
}
