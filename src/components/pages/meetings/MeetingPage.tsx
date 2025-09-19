import React from "react";
import CustomTable from "@/components/ui/table/CustomTable";
import { columns, meetings } from "@/data/meetingLists";

const MeetingPage = () => {
    return (
        <div className="meetingPageWrapper px-5 py-6">
            {/* <AddMeetingButton /> */}

            {/* Meeting Table */}
            <CustomTable
                columns={columns}
                data={meetings}
                pageSize={10}
                tableTitle="Meeting List"
            />
        </div>
    );
};

export default MeetingPage;
