import { AppSidebar } from '@/components/app-sidebar';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import React from 'react';


const Users = () => {
  return  <SidebarProvider>
             <AppSidebar />
             <main className="w-full bg-white">
               <SidebarTrigger />

             </main>
           </SidebarProvider>;
};

export default Users;
