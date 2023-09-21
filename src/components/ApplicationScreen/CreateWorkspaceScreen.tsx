'use client'
import AuthenticationLayout from "../AuthenticationLayout.tsx";
import {CreateWorkspaceForm} from "../CreateWorkspaceForm.tsx";


export default function CreateWorkspaceScreen(){

    return  <AuthenticationLayout header="Create your workspace">
        <CreateWorkspaceForm/>
    </AuthenticationLayout>
}
