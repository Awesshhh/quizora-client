"use client"

import React from 'react'
import { Link } from 'next/link'
export default function DashboardStudent(){
  return (<div className="grid md:grid-cols-3 gap-6">
    <div className="card"><h3 className="font-bold text-lg mb-2">Créer une partie</h3><ul className="list-disc pl-5 text-blue-200/90"><li><Link className="link" to="/editor">Quiz</Link></li><li>Présentation</li><li>Sondage</li><li>Story</li><li>Cours en ligne</li></ul></div>
    <div className="card"><h3 className="font-bold text-lg mb-2">Rejoindre une partie</h3><p className="text-blue-200/90">Utilisez le code PIN ou le QR.</p><Link className="btn mt-2" to="/join">Rejoindre</Link></div>
    <div className="card"><h3 className="font-bold text-lg mb-2">Historique</h3><p className="text-blue-200/90">Vos parties récentes apparaîtront ici.</p><Link className="btn btn-secondary mt-2" to="/library">Bibliothèque</Link></div>
  </div>)
}
