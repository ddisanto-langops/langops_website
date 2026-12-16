"use client";

import { getCrowdinProjects, getProjectFiles } from "@/app/lib/server-actions";
import styles from "@/app/lib/filter.module.css";
import { ComboBox, ComboBoxItem } from "@/app/ui/components/Dropdown/ComboBox";
import { useEffect, useState } from "react";
import { CrowdinFilesResponse, CrowdinProjectResponse } from "@/app/lib/types";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

export function IdmlSelectors() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const [crowdinProjects, setCrowdinProjects] = useState<CrowdinProjectResponse | null>(null)
    const [projectFiles, setProjectFiles] = useState<CrowdinFilesResponse | null>(null)

    const projectId = Number(searchParams.get("project")) ?? null
    const fileId = Number(searchParams.get("file")) ?? null

    useEffect(() => {
        const fetchCrowdinProjects = async () => {
            const projects = await getCrowdinProjects()
            setCrowdinProjects(projects)
        } 
        fetchCrowdinProjects()
        
        }, []
    )

    useEffect(() => {
        if (!projectId) return
        const fetchProjectFiles = async () => {
            const files = await getProjectFiles(projectId)
            setProjectFiles(files)
        }
        fetchProjectFiles()
    }, [projectId]
    )

    const handleProjectSelect = (id: number) => {

        const params = new URLSearchParams(searchParams.toString())
        params.set("project", String(id))
        params.delete("file")
        router.push(`${pathname}?${params.toString()}`)
    }

    const handleFileSelect = (name: string, id: number) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set("file", String(id))
        router.push(`${pathname}?${params.toString()}`)
    }

    const projectNameFromId = () => {
        const project = crowdinProjects?.data.find((project) => project.data.id === projectId)
        if (project) return project.data.name
        return ""
    }

    const fileNameFromId = () => {
        const file = projectFiles?.data.find((file) => file.data.id === fileId)
        if (file) return file.data.name
        return ""
    }

    return (
        <div className="flex flex-col md:flex-row justify-center gap-4">
            <ComboBox
                className={styles.dropdown}
                selectionMode="single"
                placeholder="Select Project..."
                aria-label="projects"
                value={projectNameFromId()}
            >
                { crowdinProjects ?
                    crowdinProjects?.data?.map((project) => {
                        return (
                            <ComboBoxItem
                                key={project.data.id}
                                id={project.data.name}
                                textValue={project.data.name}
                                onClick={() => handleProjectSelect(project.data.id)}
                            >
                                {project.data.name}
                            </ComboBoxItem>
                        )
                    })
                    : <p>No Projects Found</p>
                }
            </ComboBox>

            <ComboBox
                className={styles.dropdown}
                selectionMode="single"
                placeholder="Select File..."
                aria-label="files"
                value={fileNameFromId()}
            >
                {
                    projectFiles ?
                    projectFiles.data?.filter((file) => file.data.type === "idml")
                    .map((file) => {
                        return (
                            <ComboBoxItem
                                key={file.data.id}
                                id={file.data.name}
                                textValue={file.data.name}
                                onClick={() => handleFileSelect(file.data.name, file.data.id)}
                            >
                                {file.data.name}
                            </ComboBoxItem>
                        )
                    })
                    : <p>No Files Found</p>
                }
            </ComboBox>
        </div>
    )
}