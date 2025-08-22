import { Calendar, Home, Inbox, Search, Settings } from "lucide-react"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// Menu items.
const items = [
  {
    title: "Dashboard",
    url: "/dashboard",
    icon: () => (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 2H2.66667C2.29848 2 2 2.29848 2 2.66667V7.33333C2 7.70152 2.29848 8 2.66667 8H6C6.36819 8 6.66667 7.70152 6.66667 7.33333V2.66667C6.66667 2.29848 6.36819 2 6 2Z" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M13.3333 2H10C9.63181 2 9.33333 2.29848 9.33333 2.66667V4.66667C9.33333 5.03486 9.63181 5.33333 10 5.33333H13.3333C13.7015 5.33333 14 5.03486 14 4.66667V2.66667C14 2.29848 13.7015 2 13.3333 2Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M13.3333 8H10C9.63181 8 9.33333 8.29848 9.33333 8.66667V13.3333C9.33333 13.7015 9.63181 14 10 14H13.3333C13.7015 14 14 13.7015 14 13.3333V8.66667C14 8.29848 13.7015 8 13.3333 8Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M6 10.6667H2.66667C2.29848 10.6667 2 10.9651 2 11.3333V13.3333C2 13.7015 2.29848 14 2.66667 14H6C6.36819 14 6.66667 13.7015 6.66667 13.3333V11.3333C6.66667 10.9651 6.36819 10.6667 6 10.6667Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
</svg>

    ),
  },
  
  {
    title: "Users",
    url: "/users",
    icon: () => (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6 2H2.66667C2.29848 2 2 2.29848 2 2.66667V7.33333C2 7.70152 2.29848 8 2.66667 8H6C6.36819 8 6.66667 7.70152 6.66667 7.33333V2.66667C6.66667 2.29848 6.36819 2 6 2Z" stroke="#1E293B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M13.3333 2H10C9.63181 2 9.33333 2.29848 9.33333 2.66667V4.66667C9.33333 5.03486 9.63181 5.33333 10 5.33333H13.3333C13.7015 5.33333 14 5.03486 14 4.66667V2.66667C14 2.29848 13.7015 2 13.3333 2Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M13.3333 8H10C9.63181 8 9.33333 8.29848 9.33333 8.66667V13.3333C9.33333 13.7015 9.63181 14 10 14H13.3333C13.7015 14 14 13.7015 14 13.3333V8.66667C14 8.29848 13.7015 8 13.3333 8Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M6 10.6667H2.66667C2.29848 10.6667 2 10.9651 2 11.3333V13.3333C2 13.7015 2.29848 14 2.66667 14H6C6.36819 14 6.66667 13.7015 6.66667 13.3333V11.3333C6.66667 10.9651 6.36819 10.6667 6 10.6667Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
</svg>

    ),
  },

  {
    title: "Brokers",
    url: "#",
    icon: () => (
     <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.6667 14V12.6667C10.6667 11.9594 10.3857 11.2811 9.88562 10.781C9.38552 10.281 8.70724 10 8 10H4C3.29276 10 2.61448 10.281 2.11438 10.781C1.61429 11.2811 1.33333 11.9594 1.33333 12.6667V14" stroke="#1F2937" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M10.6667 2.08533C11.2385 2.23357 11.7449 2.5675 12.1065 3.0347C12.468 3.5019 12.6641 4.07592 12.6641 4.66666C12.6641 5.2574 12.468 5.83142 12.1065 6.29862C11.7449 6.76582 11.2385 7.09975 10.6667 7.24799" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M14.6667 14V12.6667C14.6662 12.0758 14.4696 11.5019 14.1076 11.0349C13.7456 10.5679 13.2388 10.2344 12.6667 10.0867" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M6 7.33333C7.47276 7.33333 8.66667 6.13943 8.66667 4.66667C8.66667 3.19391 7.47276 2 6 2C4.52724 2 3.33333 3.19391 3.33333 4.66667C3.33333 6.13943 4.52724 7.33333 6 7.33333Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
</svg>


    ),
  },

  {
    title: "Transactions",
    url: "#",
    icon: () => (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.33333 1.33334V4.00001C9.33333 4.35363 9.47381 4.69277 9.72386 4.94282C9.97391 5.19287 10.313 5.33334 10.6667 5.33334H13.3333" stroke="#1F2937" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M10 12C10 11.4696 9.78929 10.9609 9.41421 10.5858C9.03914 10.2107 8.53043 10 8 10C7.46957 10 6.96086 10.2107 6.58579 10.5858C6.21071 10.9609 6 11.4696 6 12" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M10 1.33334H4C3.64638 1.33334 3.30724 1.47382 3.05719 1.72387C2.80714 1.97392 2.66667 2.31305 2.66667 2.66668V13.3333C2.66667 13.687 2.80714 14.0261 3.05719 14.2762C3.30724 14.5262 3.64638 14.6667 4 14.6667H12C12.3536 14.6667 12.6928 14.5262 12.9428 14.2762C13.1929 14.0261 13.3333 13.687 13.3333 13.3333V4.66668L10 1.33334Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M8 10C8.73638 10 9.33333 9.40306 9.33333 8.66668C9.33333 7.9303 8.73638 7.33334 8 7.33334C7.26362 7.33334 6.66667 7.9303 6.66667 8.66668C6.66667 9.40306 7.26362 10 8 10Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
</svg>


    ),
  },

  {
    title: "Deals",
    url: "#",
    icon: () => (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.6667 13.3333V2.66668C10.6667 2.31305 10.5262 1.97392 10.2761 1.72387C10.0261 1.47382 9.68696 1.33334 9.33333 1.33334H6.66667C6.31305 1.33334 5.97391 1.47382 5.72386 1.72387C5.47381 1.97392 5.33333 2.31305 5.33333 2.66668V13.3333M2.66667 4.00001H13.3333C14.0697 4.00001 14.6667 4.59696 14.6667 5.33334V12C14.6667 12.7364 14.0697 13.3333 13.3333 13.3333H2.66667C1.93029 13.3333 1.33333 12.7364 1.33333 12V5.33334C1.33333 4.59696 1.93029 4.00001 2.66667 4.00001Z" stroke="#1F2937" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
</svg>


    ),
  },

  {
    title: "Founder AMA",
    url: "#",
    icon: () => (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.66667 11.3333C1.20095 9.13551 1.20095 6.86449 1.66667 4.66667C1.72786 4.44347 1.8461 4.24005 2.00974 4.0764C2.17339 3.91276 2.37681 3.79453 2.6 3.73333C6.17564 3.14097 9.82437 3.14097 13.4 3.73333C13.6232 3.79453 13.8266 3.91276 13.9903 4.0764C14.1539 4.24005 14.2721 4.44347 14.3333 4.66667C14.7991 6.86449 14.7991 9.13551 14.3333 11.3333C14.2721 11.5565 14.1539 11.7599 13.9903 11.9236C13.8266 12.0872 13.6232 12.2055 13.4 12.2667C9.82438 12.8591 6.17563 12.8591 2.6 12.2667C2.37681 12.2055 2.17339 12.0872 2.00974 11.9236C1.8461 11.7599 1.72786 11.5565 1.66667 11.3333Z" stroke="#1F2937" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M6.66667 10L10 8L6.66667 6V10Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
</svg>


    ),
  },

  {
    title: "Notifications Management",
    url: "#",
    icon: () => (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.84533 14C6.96236 14.2027 7.13068 14.371 7.33336 14.488C7.53605 14.605 7.76596 14.6666 8 14.6666C8.23404 14.6666 8.46395 14.605 8.66664 14.488C8.86932 14.371 9.03764 14.2027 9.15467 14M2.17467 10.2173C2.08758 10.3128 2.0301 10.4315 2.00924 10.559C1.98837 10.6865 2.00501 10.8174 2.05714 10.9356C2.10926 11.0538 2.19462 11.1544 2.30284 11.225C2.41105 11.2956 2.53745 11.3332 2.66667 11.3333H13.3333C13.4625 11.3334 13.589 11.2959 13.6972 11.2254C13.8055 11.1549 13.891 11.0545 13.9433 10.9364C13.9955 10.8182 14.0123 10.6874 13.9916 10.5599C13.9709 10.4323 13.9136 10.3136 13.8267 10.218C12.94 9.30401 12 8.33268 12 5.33334C12 4.27248 11.5786 3.25506 10.8284 2.50492C10.0783 1.75477 9.06087 1.33334 8 1.33334C6.93914 1.33334 5.92172 1.75477 5.17157 2.50492C4.42143 3.25506 4 4.27248 4 5.33334C4 8.33268 3.05933 9.30401 2.17467 10.2173Z" stroke="#1F2937" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
</svg>


    ),
  },
  {
    title: "Community",
    url: "#",
    icon: () => (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10.6667 14V12.6667C10.6667 11.9594 10.3857 11.2811 9.88562 10.781C9.38552 10.281 8.70724 10 8 10H4C3.29276 10 2.61448 10.281 2.11438 10.781C1.61429 11.2811 1.33333 11.9594 1.33333 12.6667V14" stroke="#1F2937" strokeWidth="1.33" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M10.6667 2.08533C11.2385 2.23357 11.7449 2.5675 12.1065 3.0347C12.468 3.5019 12.6641 4.07592 12.6641 4.66666C12.6641 5.2574 12.468 5.83142 12.1065 6.29862C11.7449 6.76582 11.2385 7.09975 10.6667 7.24799" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M14.6667 14V12.6667C14.6662 12.0758 14.4696 11.5019 14.1076 11.0349C13.7456 10.5679 13.2388 10.2344 12.6667 10.0867" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
<path d="M6 7.33333C7.47276 7.33333 8.66667 6.13943 8.66667 4.66667C8.66667 3.19391 7.47276 2 6 2C4.52724 2 3.33333 3.19391 3.33333 4.66667C3.33333 6.13943 4.52724 7.33333 6 7.33333Z" stroke="#1F2937" strokeWidth="1.33333" strokeLinecap="round" strokeLinejoin="round"/>
</svg>


    ),
  },
];


export function AppSidebar() {
  return (
    <Sidebar>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Application</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild>
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  )
}