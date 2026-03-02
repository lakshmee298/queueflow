import SupportTicket from '../models/SupportTicket.js';
import { detectSupportPriority } from '../services/priorityService.js';

export const createTicket = async (req, res) => {
  try {
    const { subject, message, tokenId } = req.body;

    // AI-based priority detection
    const detectedPriority = detectSupportPriority(subject, message);

    const ticket = await SupportTicket.create({
      user: req.user._id,
      token: tokenId,
      subject,
      message,
      priority: detectedPriority
    });

    const populatedTicket = await SupportTicket.findById(ticket._id)
      .populate('user', 'name email phone')
      .populate('token', 'tokenNumber department');

    req.io.emit('newSupportTicket', populatedTicket);

    res.status(201).json(populatedTicket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getMyTickets = async (req, res) => {
  try {
    const tickets = await SupportTicket.find({ user: req.user._id })
      .populate('token', 'tokenNumber department')
      .sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllTickets = async (req, res) => {
  try {
    const { status } = req.query;
    const filter = status ? { status } : {};

    const tickets = await SupportTicket.find(filter)
      .populate('user', 'name email phone')
      .populate('token', 'tokenNumber department')
      .sort({ createdAt: -1 });
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const respondToTicket = async (req, res) => {
  try {
    const { response, status } = req.body;

    const ticket = await SupportTicket.findByIdAndUpdate(
      req.params.id,
      {
        response,
        status: status || 'in_progress',
        respondedBy: req.user._id,
        respondedAt: new Date()
      },
      { new: true }
    ).populate('user', 'name email phone');

    req.io.emit('ticketUpdated', ticket);

    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
