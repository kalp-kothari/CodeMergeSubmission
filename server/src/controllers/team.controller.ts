import { Request, Response, NextFunction } from 'express';
import { prisma } from '../config/prisma';
import { getEligibleTeams as fetchEligibleTeams } from '../services/submission.service';

export const getEligibleTeams = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const eventSlug = (req.query.eventSlug as string) || 'codemerge-v2';
    const teams = await fetchEligibleTeams(eventSlug);
    res.json(teams);
  } catch (error) {
    next(error);
  }
};

export const verifyTeamLeader = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { teamId, leaderEmail } = req.body;

    if (!teamId || !leaderEmail) {
      return res.status(400).json({
        verified: false,
        error: 'Please select your team and enter the team leader email.',
      });
    }

    const team = await prisma.team.findUnique({
      where: {
        id: teamId,
      },
      select: {
        teamName: true,
        leaderEmail: true,
      },
    });

    if (!team) {
      return res.status(404).json({
        verified: false,
        error: 'Selected team was not found. Please select a valid team from the list.',
      });
    }

    if (!team.leaderEmail) {
      return res.status(403).json({
        verified: false,
        error: `No team leader email is registered for "${team.teamName}". Please contact an organizer.`,
      });
    }

    const verified =
      team.leaderEmail.trim().toLowerCase() ===
      leaderEmail.trim().toLowerCase();

    if (!verified) {
      return res.status(403).json({
        verified: false,
        error: `The email entered does not match the team leader's registered email for "${team.teamName}". Please check either the selected team or the team leader email.`,
      });
    }

    return res.json({
      verified: true,
    });
  } catch (error) {
    next(error);
  }
};