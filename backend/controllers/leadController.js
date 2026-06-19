import Lead from '../models/Lead.js';
import { classifyLead } from '../services/aiService.js';
import { sendNotificationEmail } from '../services/emailService.js';
import { appendToSheet } from '../services/sheetService.js';

export const createLead = async (req, res) => {
  try {
    const { name, email, budget, timeline, projectDetails } = req.body;

    // Optional duplicate check (e.g. within last 24 hours)
    const recentLead = await Lead.findOne({ email }).sort({ createdAt: -1 });
    if (recentLead) {
      const oneDay = 24 * 60 * 60 * 1000;
      if (Date.now() - new Date(recentLead.createdAt).getTime() < oneDay) {
        return res.status(400).json({ message: 'A recent inquiry with this email already exists.' });
      }
    }

    const leadData = { name, email, budget, timeline, projectDetails };
    
    // Classify lead locally using Gemini
    const classification = await classifyLead(leadData);

    const lead = new Lead({
      ...leadData,
      aiScore: classification.score,
      aiReason: classification.reason
    });

    await lead.save();

    // Trigger async side-effects (Email & Google Sheets)
    sendNotificationEmail(leadData, classification);
    appendToSheet(leadData, classification);

    res.status(201).json({ message: 'Inquiry submitted successfully' });
  } catch (error) {
    console.error('Error creating lead:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json(leads);
  } catch (error) {
    console.error('Error getting leads:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const updateLead = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, notes } = req.body;

    const lead = await Lead.findById(id);
    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    if (status) lead.status = status;
    if (notes !== undefined) lead.notes = notes;

    await lead.save();

    res.json({ message: 'Lead updated successfully', lead });
  } catch (error) {
    console.error('Error updating lead:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteLead = async (req, res) => {
  try {
    const { id } = req.params;
    const lead = await Lead.findByIdAndDelete(id);

    if (!lead) return res.status(404).json({ message: 'Lead not found' });

    res.json({ message: 'Lead deleted successfully' });
  } catch (error) {
    console.error('Error deleting lead:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
