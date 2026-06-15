"use client"

import { useState } from "react"
import Image from "next/image"
import { X, ChevronLeft, ChevronRight, MapPin, Calendar, Zap } from "lucide-react"

interface Project {
  id: number
  title: string
  location: string
  date: string
  industry: string
  power: string
  savings: string
  description: string
  image: string
  beforeImage?: string
  afterImage?: string
}

const projects: Project[] = [
  {
    id: 1,
    title: "Complexo Industrial Metalúrgico",
    location: "São Paulo, SP",
    date: "2024",
    industry: "Metalurgia",
    power: "2.5 MW",
    savings: "35% redução",
    description: "Migração completa para o Mercado Livre com implementação de sistema de monitoramento em tempo real.",
    image: "/projects/industrial-team.jpg"
  },
  {
    id: 2,
    title: "Shopping Center Regional",
    location: "Belo Horizonte, MG",
    date: "2024",
    industry: "Varejo",
    power: "1.8 MW",
    savings: "28% redução",
    description: "Projeto de eficiência energética com contrato de energia incentivada e certificação I-REC.",
    image: "/projects/shopping-team.jpg"
  },
  {
    id: 3,
    title: "Indústria Alimentícia",
    location: "Campinas, SP",
    date: "2023",
    industry: "Alimentícia",
    power: "3.2 MW",
    savings: "42% redução",
    description: "Implementação de energia renovável com processo de migração em tempo recorde.",
    image: "/projects/food-industry.jpg"
  },
  {
    id: 4,
    title: "Complexo Hospitalar",
    location: "Rio de Janeiro, RJ",
    date: "2023",
    industry: "Saúde",
    power: "1.5 MW",
    savings: "31% redução",
    description: "Migração com foco em estabilidade e continuidade para área crítica de saúde.",
    image: "/projects/hospital-team.jpg"
  },
  {
    id: 5,
    title: "Parque Tecnológico",
    location: "Florianópolis, SC",
    date: "2023",
    industry: "Tecnologia",
    power: "2.1 MW",
    savings: "38% redução",
    description: "Solução integrada com energia limpa e monitoramento inteligente para startups.",
    image: "/projects/tech-park.jpg"
  },
  {
    id: 6,
    title: "Indústria Têxtil",
    location: "Fortaleza, CE",
    date: "2022",
    industry: "Têxtil",
    power: "2.8 MW",
    savings: "33% redução",
    description: "Migração com energia incentivada e implementação de práticas ESG.",
    image: "/projects/textile-industry.jpg"
  }
]

export function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const openModal = (project: Project) => {
    setSelectedProject(project)
    setCurrentImageIndex(0)
  }

  const closeModal = () => {
    setSelectedProject(null)
    setCurrentImageIndex(0)
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % 1)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + 1) % 1)
  }

  const getImageSrc = (project: Project, index: number) => {
    return project.image
  }

  return (
    <section className="py-16 px-8 md:px-16" id="projetos">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#0A3B1D] mb-4">
            Projetos Realizados
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Conheça alguns dos projetos que transformaram a gestão energética 
            de empresas em todo o Brasil
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition-transform hover:scale-105"
              onClick={() => openModal(project)}
            >
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={`Equipe feliz no projeto ${project.title}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 bg-[#0A3B1D] text-white px-3 py-1 rounded-full text-sm">
                  {project.savings}
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-2">
                  <MapPin className="h-4 w-4" />
                  <span>{project.location}</span>
                  <span>•</span>
                  <Calendar className="h-4 w-4" />
                  <span>{project.date}</span>
                </div>
                
                <h3 className="text-xl font-bold text-[#0A3B1D] mb-2">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {project.description}
                </p>
                
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <Zap className="h-4 w-4 text-[#0A3B1D]" />
                    <span className="text-sm font-medium">{project.power}</span>
                  </div>
                  <span className="text-sm text-gray-500">{project.industry}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedProject && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="relative">
                <button
                  onClick={closeModal}
                  className="absolute top-4 right-4 z-10 p-2 bg-white rounded-full shadow-lg hover:bg-gray-100"
                >
                  <X className="h-5 w-5" />
                </button>
                
                <div className="relative h-96">
                  <Image
                    src={getImageSrc(selectedProject, currentImageIndex)}
                    alt={`Equipe feliz no projeto ${selectedProject.title}`}
                    fill
                    className="object-cover"
                  />
                </div>
                
                <div className="p-8">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h3 className="text-2xl font-bold text-[#0A3B1D] mb-2">
                        {selectedProject.title}
                      </h3>
                      <div className="flex items-center gap-4 text-gray-600">
                        <div className="flex items-center gap-1">
                          <MapPin className="h-4 w-4" />
                          <span>{selectedProject.location}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          <span>{selectedProject.date}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-2xl font-bold text-[#0A3B1D] mb-1">
                        {selectedProject.savings}
                      </div>
                      <div className="text-sm text-gray-500">economia obtida</div>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 leading-relaxed">
                    {selectedProject.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}