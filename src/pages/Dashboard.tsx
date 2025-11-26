import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger
} from "@/components/ui/dialog.tsx";

export default function Dashboard() {
    return (
        <>
            <p>Dashboard Page</p>
            <Dialog>
                <DialogTrigger>Hey</DialogTrigger>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Hey</DialogTitle>
                        <DialogDescription>Heyy</DialogDescription>
                    </DialogHeader>
                    <p>hey from dialog</p>
                </DialogContent>
            </Dialog>
        </>
    )
}