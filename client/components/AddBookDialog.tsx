import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface AddBookDialogProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
}

export function AddBookDialog({ isOpen, onOpenChange }: AddBookDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Kütüphanene Kitap Ekle</DialogTitle>
          <DialogDescription>
            Google Books API'si ile kitap arayın ve akıllı raflarınıza ekleyin.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="book-title" className="text-right">
              Kitap Adı
            </Label>
            <Input
              id="book-title"
              placeholder="Örn: Yüzüklerin Efendisi"
              className="col-span-3"
            />
          </div>
        </div>
        <DialogFooter>
          <Button type="submit">Ara ve Ekle</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
