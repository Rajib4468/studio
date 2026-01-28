import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function PdfViewer() {
  return (
    <Card className="w-full max-w-4xl shadow-lg">
      <CardContent className="p-8 space-y-4">
        <h2 className="text-xl font-bold font-headline">Sample PDF Document</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse
          lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum
          ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi.
        </p>
        <p>
          Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam
          nisl sit amet erat. Duis semper. Duis arcu massa, scelerisque vitae, consequat in,
          pretium a, enim. Pellentesque congue. Ut in risus volutpat libero pharetra tempor. Cras
          vestibulum bibendum augue. Praesent egestas leo in pede.
        </p>
        <Separator className="my-8" />
        <div className="text-center text-sm text-muted-foreground">Page 1 of 2</div>
        <Separator className="my-8" />
        <h2 className="text-xl font-bold font-headline">Page 2</h2>
        <p>
          Praesent ut ligula non mi varius sagittis. Cras sit amet nibh libero, in gravida nulla.
          Nulla vel metus scelerisque ante sollicitudin commodo. Cras purus odio, vestibulum in
          vulputate at, tempus viverra turpis. Fusce condimentum nunc ac nisi vulputate fringilla.
          Donec lacinia congue felis in faucibus.
        </p>
      </CardContent>
    </Card>
  );
}
