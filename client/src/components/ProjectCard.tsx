import type React from "react"
import type { Project } from "../types"
import { useNavigate } from "react-router-dom"
import { useState } from "react";

const ProjectCard = ({gen, setGenerations, forCommunity = false}: {gen: Project, setGenerations: React.Dispatch<React.SetStateAction<Project[]>>, forCommunity?: boolean}) => {

  const navigate = useNavigate();
  const [openMenu, setOpenMenu] = useState(false)

  return (
    <div key={gen.id} className="mb-4 break-inside-avoid">
      <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-white/20 transition group">
      {/* Preview */}
      <div>
        {gen.generateImage && (
          <img src={gen.generateImage} alt={gen.productName} className={`absolute inset-0 w-full h-full object-coever transition duration-500 ${gen.generateVideo ? 'group-hover:opacity-0' : 'group-hover:scale-105'}`} />
        )}
      </div>
      {/* Details */}
      <div></div>
      </div>
    </div>
  )
}

export default ProjectCard
