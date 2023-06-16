import MenuItem, {UiIcon, UiMenuItem} from "./MenuItem.tsx";
import _ from "lodash";
import {ChevronRightIcon, DocumentChartBarIcon, FolderIcon} from "@heroicons/react/24/outline";
import {DragDropContext, Droppable, Draggable} from "react-beautiful-dnd";
import {useMutation, useQueryClient} from "@tanstack/react-query";
import {createReportApi, updatePosition, updatePositionApi} from "../../api/report.tsx";
import {useWorkspace} from "../../context/session/hooks/useWorkspace.tsx";
import {NavLink, useLocation} from "react-router-dom";
import {useState} from "react";
import {ChevronDownIcon} from "@heroicons/react/20/solid";

function getIcon(report) {
    if (report.icon) {
        return report.icon;
    }
    if (report.type == "FOLDER") {
        return FolderIcon;
    } else {
        return DocumentChartBarIcon;
    }
}


function getName(report) {
    if (report.name) {
        return report.name;
    }
    if (report.type == "FOLDER") {
        return "Untitled folder";
    } else {
        return "Untitled";
    }
}

function getHref(report) {
    if (report.type == "FOLDER") {
        return undefined
    } else {
        return "/report/" + report.id
    }

}

const getItemStyle = (isDragging, draggableStyle) => ({
    // some basic styles to make the items look a bit nicer
    userSelect: "none",

    // change background colour if dragging
    background: isDragging ? "white" : "transparent",
    border: isDragging ? "1px solid black" : "transparent",

    // styles we need to apply on draggables
    ...draggableStyle
});

function RMenuItem(props: { report: any, innerRef: React.Ref<any> }) {
    const {report, innerRef, ...rest} = props;
    const {pathname} = useLocation();
    const current= (getHref(report) == pathname)
    const [open, setOpen] = useState(false)
    const name=getName(report)
    const icon=getIcon(report)
    if(report.type == "FOLDER"){
        const chrevron = open ? ChevronDownIcon : ChevronRightIcon
        return <li key={props.name} {...rest} ref={innerRef} className="-mx-2">
            <UiMenuItem current={current} component="div" to={props.href} onClick={()=>setOpen(!open)}>
                <UiIcon icon={chrevron} current={false}/>
                {icon && <UiIcon icon={icon} current={current}/>}
                {name}
            </UiMenuItem>
        </li>
    }else{
        const href=getHref(report)
        return <li key={props.name} {...rest} ref={innerRef} className="-mx-2">
            <UiMenuItem current={current} component={NavLink} to={href}>
                <div className="w-3"/>
                {icon && <UiIcon icon={icon} current={current}/>}
                {name}
            </UiMenuItem>
        </li>

    }






}

function renderReportMenuItem(report, index) {
    return <Draggable key={report.id} draggableId={report.id} index={index}>
        {(provided, snapshot) => (
            <RMenuItem report={report} innerRef={provided.innerRef}
                       {...provided.draggableProps}
                       {...provided.dragHandleProps}
                       style={getItemStyle(snapshot.isDragging, provided.draggableProps.style)}
            />

        )}
    </Draggable>
}



export default function ReportMenuItems(props: { reports: any[] }) {

    const workspace = useWorkspace()[0];
    const queryClient = useQueryClient()

    const updatePosition = useMutation({
        mutationFn: (data: {id: string, position: number}) => updatePositionApi(data.id, {position: data.position}),
        onMutate: (data) => {
            queryClient.setQueryData(['reports', workspace?.id], (old) => {
                const newReports = [...old]
                const report = newReports.find((report) => report.id == data.id)
                report.position = data.position
                return _.sortBy(newReports, v=>v.position)
            })
        },
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: ['reports', workspace?.id]})
        }
    })


    function onDragEnd(result){
        const sourceIndex = result.destination.index;
        const destinationIndex = result.destination.index;
        if(destinationIndex == 0 || destinationIndex == props.reports.length -1){
            updatePosition.mutate({id: result.draggableId, position: props.reports[0].position - 1})
        }else{
            const resultsWithoutDrag =  (props.reports.slice(0, sourceIndex)).concat(props.reports.slice(sourceIndex + 1));
            const newPosition = (resultsWithoutDrag[destinationIndex-1].position + resultsWithoutDrag[destinationIndex].position)/2
            updatePosition.mutate({id: result.draggableId, position: newPosition})
        }
    }

    return (

        <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="droppable">
                {(provided, snapshot) => (
                    <ul role="list"
                        className="-mx-2 space-y-1"
                        {...provided.droppableProps}
                        ref={provided.innerRef}
                    >

                        {props.reports.map((report, index) => renderReportMenuItem(report, index))}
                        {provided.placeholder}
                    </ul>
                )
                }
            </Droppable>
        </DragDropContext>
    )
}