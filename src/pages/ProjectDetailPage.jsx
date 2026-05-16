import { useState } from 'react'
import { useParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import TabNav from '../components/TabNav'
import SocialTab from '../tabs/SocialTab'
import CopywritingTab from '../tabs/CopywritingTab'
import BannerTab from '../tabs/BannerTab'
import ImageEditTab from '../tabs/ImageEditTab'
import ImageGenTab from '../tabs/ImageGenTab'

export default function ProjectDetailPage() {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState('social')

  return (
    <>
      <Breadcrumb items={['test']} />
      <div className="max-w-[1600px] mx-auto px-6 pb-12">
        <TabNav active={activeTab} onChange={setActiveTab} />

        {activeTab === 'social' && <SocialTab />}
        {activeTab === 'copywriting' && <CopywritingTab />}
        {activeTab === 'banner' && <BannerTab />}
        {activeTab === 'image-edit' && <ImageEditTab />}
        {activeTab === 'image-gen' && <ImageGenTab />}
      </div>
    </>
  )
}
