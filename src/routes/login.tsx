// src/routes/login.tsx   →  "/login"
import { createFileRoute } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

export const Route = createFileRoute("/login")({
    component: () => (
        <div className="mx-auto max-w-sm">
            <Card>
                <CardContent className="pt-6">
                    <h2 className="mb-4 text-xl font-semibold">Login</h2>
                    <form className="space-y-3">
                        <div>
                            <Label htmlFor="email">E-Mail</Label>
                            <Input id="email" type="email" />
                        </div>
                        <div>
                            <Label htmlFor="pw">Passwort</Label>
                            <Input id="pw" type="password" />
                        </div>
                        <Button className="w-full">Anmelden</Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    ),
})
