import { describe, it, expect, beforeEach } from 'vitest';
import { 
  getPartnerRequests, 
  savePartnerRequest, 
  getChecklistAnswers, 
  saveChecklistAnswers,
  getTrackingRecords,
  updateTrackingStage
} from '../utils/storage';
import { PartnerRequest } from '../types';

describe('Partner Requests, Checklist & Tracker Operations', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('saves and retrieves simulated partner inquiries', () => {
    const newReq: PartnerRequest = {
      id: 'req-test-1',
      partnerId: 'part-01',
      partnerName: 'Annam Community Kitchen',
      userName: 'Test Coordinator',
      userEmail: 'coordinator@example.com',
      interestCategory: 'donation',
      message: 'Offering 30 lunch boxes.',
      submittedAt: new Date().toISOString(),
    };

    savePartnerRequest(newReq);
    const requests = getPartnerRequests();
    expect(requests.length).toBe(1);
    expect(requests[0].partnerName).toBe('Annam Community Kitchen');
    expect(requests[0].interestCategory).toBe('donation');
  });

  it('stores and retrieves safety checklist toggle answers', () => {
    saveChecklistAnswers({ 'chk-1': true, 'chk-2': true, 'chk-3': false });
    const answers = getChecklistAnswers();
    expect(answers['chk-1']).toBe(true);
    expect(answers['chk-2']).toBe(true);
    expect(answers['chk-3']).toBe(false);
    expect(answers['chk-4']).toBeUndefined();
  });

  it('updates tracking record stage and recalculates completion', () => {
    const initialRecords = getTrackingRecords();
    const firstId = initialRecords[0].id;

    updateTrackingStage(firstId, 4);
    const updatedRecords = getTrackingRecords();
    const record = updatedRecords.find(r => r.id === firstId);

    expect(record?.currentStage).toBe(4);
    expect(record?.stages.find(s => s.id === 3)?.completed).toBe(true);
    expect(record?.stages.find(s => s.id === 4)?.active).toBe(true);
  });
});
