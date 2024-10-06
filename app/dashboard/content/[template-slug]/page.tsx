'use client'

import React, { useContext, useState } from 'react'
import FormSection from '../_components/FormSection'
import OutputSection from '../_components/OutputSection'
import { TEMPLATE } from '../../_components/TemplateListSection'
import Templates from '@/app/(data)/Templates'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { chatSession } from '@/utils/AiModal'
import { db } from '@/utils/db'
import { AIOutput } from '@/utils/schema'
import { useUser } from '@clerk/nextjs'
import moment from 'moment'
import { TotalUsageContext } from '@/app/(context)/TotalUsageContext'
import { toast, ToastContainer } from 'react-toastify'
import { useRouter } from 'next/navigation'
import { UpdateCreditUsageContext } from '@/app/(context)/UpdateCreditUsageContext'

interface PROPS {
    params: {
        'template-slug': string
    }
}

const CreateNewContent = (props: PROPS) => {

    const selectedTemplate: TEMPLATE | undefined = Templates?.find((item) => item?.slug == props.params['template-slug'])
    const { user } = useUser();
    const [loading, setLoading] = useState(false);
    const [aiOutput, setAiOutput] = useState<string>('');
    const { totalUsage, setTotalUsage } = useContext(TotalUsageContext);
    const router = useRouter();
    const { updateCreditUsage, setUpdateCreditUsage } = useContext(UpdateCreditUsageContext);

    const GenerateAIContent = async (formData: any) => {
        if (totalUsage >= 10000) {
            toast("Free credits exceeded. Please upgrade your plan!")
            router.push('/dashboard/billing')
            return ;
        }
     
        setLoading(true);
        const SelectedPrompt = selectedTemplate?.aiPrompt;

        const FinalAIPrompt = JSON.stringify(formData) + ", " + SelectedPrompt;

        const result = await chatSession.sendMessage(FinalAIPrompt);
        setAiOutput(result?.response.text())
        await SaveInDb(JSON.stringify(formData), selectedTemplate?.slug, result?.response.text())
        setLoading(false);

        setUpdateCreditUsage(Date.now())
    }

    const SaveInDb = async (formData: any, slug: any, aiResp: string) => {
        
        /** @ts-ignore */
        const result = await db.insert(AIOutput).values({
            formData: formData,
            templateSlug: slug,
            aiResponse: aiResp,
            createdBy: user?.primaryEmailAddress?.emailAddress,
            createdAt: moment().format('DD/MM/yyyy')
        })
    }

    return (
        <div className='p-5'>
            <ToastContainer />
            <Link href={'/dashboard'}>
                <Button className='shadow-xl'><ArrowLeft /> Back</Button>
            </Link>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 py-5'>
                {/* Form Section */}
                <FormSection loading={loading} selectedTemplate={selectedTemplate} userFormInput={(v: any) => GenerateAIContent(v)} />

                {/* Output Section */}
                <div className='col-span-2'>
                    <OutputSection aiOutput={aiOutput} />
                </div>
            </div>
        </div>
    )
}

export default CreateNewContent
