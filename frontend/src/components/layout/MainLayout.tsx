import { cn } from '@/lib/utils';
import useLearningStore from '@/store/useLearningStore';
import LogoutButton from '../LogoutButton';

interface MainLayoutProps {
    children: React.ReactNode;
    sidePanel: React.ReactNode;
    widthRatio?: { side: number; main: number };
}

const MainLayout = ({ children, sidePanel, widthRatio = { side: 30, main: 70 } }: MainLayoutProps) => {
    const { auth } = useLearningStore();

    return (
        <div className="flex flex-col h-screen w-screen overflow-hidden bg-background">
            {/* Header with user info and logout */}
            <header className="h-14 border-b border-border bg-card px-6 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center space-x-3">
                    <h1 className="text-xl font-bold text-primary">FreeMind 🧠</h1>
                    {auth.user && (
                        <span className="text-sm text-muted-foreground">
                            Welcome, {auth.user.full_name || auth.user.username}
                        </span>
                    )}
                </div>
                <LogoutButton />
            </header>

            {/* Main content area */}
            <div className="flex flex-1 overflow-hidden">
                {/* Side Panel - 30% */}
                <aside
                    className={cn(
                        "border-r border-border bg-card overflow-y-auto",
                        "transition-all duration-300"
                    )}
                    style={{ width: `${widthRatio.side}%`, minWidth: '280px' }}
                >
                    {sidePanel}
                </aside>

                {/* Main Content Panel - 70% */}
                <main
                    className="overflow-y-auto bg-background"
                    style={{ width: `${widthRatio.main}%` }}
                >
                    {children}
                </main>
            </div>
        </div>
    );
};

export default MainLayout;
