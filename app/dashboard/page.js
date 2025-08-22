  import { AppSidebar } from "@/components/app-sidebar";
  import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
  import Link from "next/link";
  import React from "react";

  const Dashboard = () => {
    const stats = [
      {
        title: "Total Users",
        value: "12,385",
        icon: (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 21V19C16 17.9391 15.5786 16.9217 14.8284 16.1716C14.0783 15.4214 13.0609 15 12 15H6C4.93913 15 3.92172 15.4214 3.17157 16.1716C2.42143 16.9217 2 17.9391 2 19V21"
              stroke="#C9A74E"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M16 3.12799C16.8578 3.35036 17.6174 3.85125 18.1597 4.55205C18.702 5.25285 18.9962 6.11388 18.9962 6.99999C18.9962 7.8861 18.702 8.74713 18.1597 9.44793C17.6174 10.1487 16.8578 10.6496 16 10.872"
              stroke="#C9A74E"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M22 21V19C21.9993 18.1137 21.7044 17.2528 21.1614 16.5523C20.6184 15.8519 19.8581 15.3516 19 15.13"
              stroke="#C9A74E"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
            <path
              d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z"
              stroke="#C9A74E"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        ),
      },
      {
        title: "Live Deals",
        value: "7",
        icon: (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16 20V4C16 3.46957 15.7893 2.96086 15.4142 2.58579C15.0391 2.21071 14.5304 2 14 2H10C9.46957 2 8.96086 2.21071 8.58579 2.58579C8.21071 2.96086 8 3.46957 8 4V20M4 6H20C21.1046 6 22 6.89543 22 8V18C22 19.1046 21.1046 20 20 20H4C2.89543 20 2 19.1046 2 18V8C2 6.89543 2.89543 6 4 6Z"
              stroke="#C9A74E"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        ),
      },
      {
        title: "Private Deals",
        value: "4",
        icon: (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M7.99995 8.00001H15.9999M7.99995 12H15.9999M12.9999 17L7.99995 16H8.99995C10.0608 16 11.0782 15.5786 11.8284 14.8284C12.5785 14.0783 12.9999 13.0609 12.9999 12C12.9999 10.9391 12.5785 9.92172 11.8284 9.17158C11.0782 8.42143 10.0608 8.00001 8.99995 8.00001M3.84995 8.62001C3.70399 7.96253 3.7264 7.27885 3.91511 6.63235C4.10381 5.98584 4.4527 5.39745 4.92942 4.92173C5.40614 4.446 5.99526 4.09835 6.64216 3.911C7.28905 3.72365 7.97278 3.70267 8.62995 3.85001C8.99166 3.28431 9.48995 2.81876 10.0789 2.49629C10.6678 2.17382 11.3285 2.00479 11.9999 2.00479C12.6714 2.00479 13.332 2.17382 13.921 2.49629C14.5099 2.81876 15.0082 3.28431 15.3699 3.85001C16.0281 3.70203 16.713 3.72292 17.3609 3.91072C18.0089 4.09852 18.5988 4.44715 19.0758 4.92416C19.5528 5.40117 19.9014 5.99108 20.0892 6.63901C20.277 7.28694 20.2979 7.97184 20.1499 8.63001C20.7156 8.99171 21.1812 9.49001 21.5037 10.079C21.8261 10.6679 21.9952 11.3286 21.9952 12C21.9952 12.6715 21.8261 13.3321 21.5037 13.9211C21.1812 14.51 20.7156 15.0083 20.1499 15.37C20.2973 16.0272 20.2763 16.7109 20.089 17.3578C19.9016 18.0047 19.554 18.5938 19.0782 19.0705C18.6025 19.5473 18.0141 19.8961 17.3676 20.0848C16.7211 20.2736 16.0374 20.296 15.3799 20.15C15.0187 20.7179 14.52 21.1854 13.9301 21.5093C13.3401 21.8332 12.678 22.0031 12.0049 22.0031C11.3319 22.0031 10.6698 21.8332 10.0798 21.5093C9.48987 21.1854 8.99119 20.7179 8.62995 20.15C7.97278 20.2973 7.28905 20.2764 6.64216 20.089C5.99526 19.9017 5.40614 19.554 4.92942 19.0783C4.4527 18.6026 4.10381 18.0142 3.91511 17.3677C3.7264 16.7212 3.70399 16.0375 3.84995 15.38C3.27991 15.0192 2.81036 14.5202 2.485 13.9292C2.15963 13.3383 1.98901 12.6746 1.98901 12C1.98901 11.3254 2.15963 10.6617 2.485 10.0708C2.81036 9.47983 3.27991 8.98076 3.84995 8.62001Z"
              stroke="#C9A74E"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        ),
      },
      {
        title: "Public Deals",
        value: "0",
        icon: (
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M8.99995 12L10.9999 14L14.9999 10M3.84995 8.62001C3.70399 7.96253 3.7264 7.27885 3.91511 6.63235C4.10381 5.98584 4.4527 5.39745 4.92942 4.92173C5.40614 4.446 5.99526 4.09835 6.64216 3.911C7.28905 3.72365 7.97278 3.70267 8.62995 3.85001C8.99166 3.28431 9.48995 2.81876 10.0789 2.49629C10.6678 2.17382 11.3285 2.00479 11.9999 2.00479C12.6714 2.00479 13.332 2.17382 13.921 2.49629C14.5099 2.81876 15.0082 3.28431 15.3699 3.85001C16.0281 3.70203 16.713 3.72292 17.3609 3.91072C18.0089 4.09852 18.5988 4.44715 19.0758 4.92416C19.5528 5.40117 19.9014 5.99108 20.0892 6.63901C20.277 7.28694 20.2979 7.97184 20.1499 8.63001C20.7156 8.99171 21.1812 9.49001 21.5037 10.079C21.8261 10.6679 21.9952 11.3286 21.9952 12C21.9952 12.6715 21.8261 13.3321 21.5037 13.9211C21.1812 14.51 20.7156 15.0083 20.1499 15.37C20.2973 16.0272 20.2763 16.7109 20.089 17.3578C19.9016 18.0047 19.554 18.5938 19.0782 19.0705C18.6025 19.5473 18.0141 19.8961 17.3676 20.0848C16.7211 20.2736 16.0374 20.296 15.3799 20.15C15.0187 20.7179 14.52 21.1854 13.9301 21.5093C13.3401 21.8332 12.678 22.0031 12.0049 22.0031C11.3319 22.0031 10.6698 21.8332 10.0798 21.5093C9.48987 21.1854 8.99119 20.7179 8.62995 20.15C7.97278 20.2973 7.28905 20.2764 6.64216 20.089C5.99526 19.9017 5.40614 19.554 4.92942 19.0783C4.4527 18.6026 4.10381 18.0142 3.91511 17.3677C3.7264 16.7212 3.70399 16.0375 3.84995 15.38C3.27991 15.0192 2.81036 14.5202 2.485 13.9292C2.15963 13.3383 1.98901 12.6746 1.98901 12C1.98901 11.3254 2.15963 10.6617 2.485 10.0708C2.81036 9.47983 3.27991 8.98076 3.84995 8.62001Z"
              stroke="#C9A74E"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        ),
      },
    ];

    const activeDeals = [
    { name: "GreenVolt Energy", valuation: "₹ 450 Cr", deadline: "3 Days Left", status: "Live" },
    { name: "SkyTech Motors", valuation: "₹ 320 Cr", deadline: "8 days Left", status: "Live" },
    { name: "NovaTech Innovations", valuation: "₹ 600 Cr", deadline: "Closed", status: "Ended" },
  ];


const activities = [
  { activity: 'John Verma completed KYC', time: '1 hour ago' },
  { activity: 'BetaX Deal closed', time: '3 hours ago' },
  { activity: 'New Poll: “Would you invest in…”', time: '5 hours ago' },
  { activity: 'Upcoming Webinar: “Maximizing Yo…”', time: '2 days ago' },
  { activity: 'Industry News: “Trends to Watch in…”', time: '1 week ago' },
  { activity: 'Alice Chen submitted a ticket', time: '2 hours ago' },
  { activity: 'Partnership with TechCorp announced', time: '4 hours ago' },
  { activity: 'New Feature Release: Dark Mode', time: '1 day ago' },
  { activity: 'User Feedback Session scheduled', time: '3 days ago' },
  { activity: 'Quarterly Earnings Report released', time: '2 weeks ago' },
  { activity: 'System Update: Version 2.3 deployed', time: '1 hour ago' },
];

    return (
      <div>
        <SidebarProvider>
          <AppSidebar />
          <main className="w-full bg-white">
            <SidebarTrigger />
            <div className="w-full flex flex-col">
              <div className="w-full flex justify-between">
                <h2>Dashboard</h2>
                <button>+ Add New Deal</button>
              </div>

              <div className="grid grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="flex flex-col gap-3 p-4 border rounded-lg"
                  >
                    <div className="flex justify-between w-full"> 
                    <h3 className="mt-2 text-lg font-semibold">{stat.title}</h3>
                    {stat.icon}
                    </div>

                    <p className="text-xl font-bold">{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* table */}
              <div className="w-full flex gap-10n">
                <div className="w-2/3">
                  <h2>Active Deals</h2>
                  <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-gray-500 text-sm border-b">
              <th className="p-2">Deal Name</th>
              <th className="p-2">Valuation</th>
              <th className="p-2">Deadline</th>
              <th className="p-2">Status</th>
              <th className="p-2"></th>
            </tr>
          </thead>
          <tbody>
            {activeDeals.map((deal, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                <td className="p-2">{deal.name}</td>
                <td className="p-2">{deal.valuation}</td>
                <td className="p-2">{deal.deadline}</td>
                <td className="p-2">
                  <span
                    className={`inline-flex items-center ${
                      deal.status === "Live" ? "text-green-600" : "text-gray-500"
                    }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full mr-2 ${
                        deal.status === "Live" ? "bg-green-500" : "bg-gray-400"
                      }`}
                    ></span>
                    {deal.status}
                  </span>
                </td>
                <td className="p-2 text-gray-400 cursor-pointer">•••</td>
              </tr>
            ))}
          </tbody>
        </table>
                </div>
                <div className="w-1/3">
                  <h2>Recent Activity</h2>
                       <table className="w-full text-sm text-left">
          <thead>
            <tr>
              <th className="py-2 px-3 font-medium text-gray-600">Activity</th>
              <th className="py-2 px-3 font-medium text-gray-600">Time Ago</th>
            </tr>
          </thead>
          <tbody>
            {activities.map((item, index) => (
              <tr
                key={index}
                className="border-t hover:bg-gray-50 transition"
              >
                <td className="py-2 px-3 text-gray-800">{item.activity}</td>
                <td className="py-2 px-3 text-gray-500">{item.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
                </div>
              </div>
            </div>
          </main>
        </SidebarProvider>
      </div>
    );
  };

  export default Dashboard;
