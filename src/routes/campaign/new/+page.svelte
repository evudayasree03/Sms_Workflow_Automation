
<script lang="ts">
  import AppShell from '#lib/components/AppShell.svelte';
  import Stepper from '#lib/components/Stepper.svelte';
  import Input from '#lib/components/Input.svelte';
  import Button from '#lib/components/Button.svelte';
  import { goto } from '$app/navigation';
  import { onMount } from 'svelte';

  type CampaignStatus = 'Draft' | 'Scheduled';

  interface Campaign {
    id: string;
    name: string;
    companyName?: string;
    description?: string;
    channel?: string;
    messageType?: string;
    senderId?: string;
    template?: string;
    contactList?: string;
    status: CampaignStatus;
    from: string;
    to: string;
    messageContent?: string;
    audienceCount?: number;
    timeFrom?: string;
    timeTo?: string;
    timeFormat?: string;
  }

  const steps = [
    { label: 'Basics', description: 'Campaign details' },
    { label: 'Message', description: 'Compose your message' },
    { label: 'Review', description: 'Schedule and confirm' }
  ];

  let currentStep = $state(0);
  let editingCampaignId = $state<string | null>(null);

  let campaignName = $state('');
  let channel = $state('SMS');
  let messageType = $state('Promotional');
  let companyName = $state('');
  let description = $state('');

  let senderId = $state('');
  let template = $state('');
  let contactList = $state('');
  let uploadedFileName = $state('');
  let messageContent = $state('');
  let audienceCount = $state('0');

  let dateFrom = $state('');
  let dateTo = $state('');
  let timeFrom = $state('09:00');
  let timeTo = $state('18:00');
  let timeFormat = $state('24');

  let feedback = $state('');

  const credits = $derived(Number(audienceCount) || 0);
  const messageLength = $derived(messageContent.length);
  const previewText = $derived(
    messageContent.trim() || 'Your message preview will appear here.'
  );

  onMount(() => {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');

    if (!id) return;

    try {
      const saved: Campaign[] = JSON.parse(
        localStorage.getItem('nitrostack-campaigns') || '[]'
      );

      const campaign = saved.find((item) => item.id === id);

      if (!campaign) {
        feedback = 'Campaign could not be found.';
        return;
      }

      editingCampaignId = campaign.id;

      campaignName = campaign.name ?? '';
      companyName = campaign.companyName ?? '';
      description = campaign.description ?? '';
      channel = campaign.channel ?? 'SMS';
      messageType = campaign.messageType ?? 'Promotional';

      senderId = campaign.senderId ?? '';
      template = campaign.template ?? '';
      contactList = campaign.contactList ?? '';
      messageContent = campaign.messageContent ?? '';
      audienceCount = String(campaign.audienceCount ?? '0');

      dateFrom = campaign.from ?? '';
      dateTo = campaign.to ?? '';
      timeFrom = campaign.timeFrom ?? '09:00';
      timeTo = campaign.timeTo ?? '18:00';
      timeFormat = campaign.timeFormat ?? '24';

      uploadedFileName = '';
    } catch {
      feedback = 'Unable to load campaign details.';
    }
  });

  function nextStep() {
    if (currentStep === 0) {
      if (!campaignName.trim() || !companyName.trim()) {
        feedback = 'Please enter a campaign name and company name.';
        return;
      }
    }

    if (currentStep === 1) {
      if (!senderId.trim() || !messageContent.trim()) {
        feedback = 'Please enter a sender ID and message content.';
        return;
      }
    }

    feedback = '';
    currentStep = Math.min(currentStep + 1, steps.length - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function previousStep() {
    feedback = '';
    currentStep = Math.max(currentStep - 1, 0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleFileUpload(event: Event) {
    const target = event.currentTarget as HTMLInputElement;
    const file = target.files?.[0];

    if (!file) return;

    const allowedExtensions = ['csv', 'xlsx', 'xls'];
    const extension = file.name.split('.').pop()?.toLowerCase();

    if (!extension || !allowedExtensions.includes(extension)) {
      feedback = 'Please upload a CSV or Excel file.';
      target.value = '';
      return;
    }

    uploadedFileName = file.name;
    contactList = file.name;
    feedback = '';
  }

  function saveCampaign(status: CampaignStatus) {
    try {
      const existingCampaigns: Campaign[] = JSON.parse(
        localStorage.getItem('nitrostack-campaigns') || '[]'
      );

      const campaignId =
        editingCampaignId || `CM${Date.now().toString().slice(-6)}`;

      const campaign: Campaign = {
        id: campaignId,
        name: campaignName.trim() || 'Untitled Campaign',
        companyName,
        description,
        channel,
        messageType,
        senderId,
        template,
        contactList: contactList || 'Not specified',
        status,
        from: dateFrom,
        to: dateTo,
        messageContent,
        audienceCount: credits,
        timeFrom,
        timeTo,
        timeFormat
      };

      const index = existingCampaigns.findIndex(
        (item) => item.id === campaignId
      );

      if (index >= 0) {
        existingCampaigns[index] = campaign;
      } else {
        existingCampaigns.push(campaign);
      }

      localStorage.setItem(
        'nitrostack-campaigns',
        JSON.stringify(existingCampaigns)
      );

      goto('/campaign');
    } catch {
      feedback = 'Unable to save campaign. Please try again.';
    }
  }

  function saveDraft() {
    saveCampaign('Draft');
  }

  function submitCampaign() {
    if (!campaignName.trim() || !companyName.trim()) {
      feedback = 'Please enter a campaign name and company name.';
      currentStep = 0;
      return;
    }

    if (!senderId.trim() || !messageContent.trim()) {
      feedback = 'Please enter a sender ID and message content.';
      currentStep = 1;
      return;
    }

    if (!dateFrom || !dateTo) {
      feedback = 'Please select a start date and end date.';
      currentStep = 2;
      return;
    }

    if (dateTo < dateFrom) {
      feedback = 'End date cannot be before start date.';
      currentStep = 2;
      return;
    }

    saveCampaign('Scheduled');
  }
</script>

<svelte:head>
  <title>{editingCampaignId ? 'Edit Campaign' : 'Create Campaign'} | NitroStack</title>
  <meta
    name="description"
    content="Create, edit and schedule messaging campaigns."
  />
</svelte:head>

<AppShell activeNav="Campaigns">
  <div class="page">
    <div class="page-header">
      <div>
        <p class="eyebrow">CAMPAIGNS</p>
        <h1>{editingCampaignId ? 'Edit Campaign' : 'Create Campaign'}</h1>
        <p class="subtitle">
          {editingCampaignId
            ? 'Update your campaign details.'
            : 'Set up your campaign in a few simple steps.'}
        </p>
      </div>

      <Button variant="outline" size="sm" onclick={saveDraft}>
        Save Draft
      </Button>
    </div>

    <div class="stepper-wrap">
      <Stepper
        {steps}
        currentStep={currentStep}
        orientation="horizontal"
      />
    </div>

    {#if feedback}
      <div class="feedback" role="status">{feedback}</div>
    {/if}

    <section class="form-card">
      {#if currentStep === 0}
        <div class="section-heading">
          <h2>Campaign basics</h2>
          <p>Give your campaign a name and choose how you want to reach your audience.</p>
        </div>

        <div class="form-grid">
          <Input
            label="Campaign name"
            name="campaignName"
            bind:value={campaignName}
            placeholder="e.g. Summer sale announcement"
            required
          />

          <Input
            label="Company name"
            name="companyName"
            bind:value={companyName}
            placeholder="Enter company name"
            required
          />

          <div class="field">
            <label for="channel">Communication channel</label>
            <select id="channel" bind:value={channel}>
              <option value="SMS">SMS</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="Email">Email</option>
              <option value="RCS">RCS</option>
              <option value="Voice">Voice</option>
            </select>
          </div>

          <div class="field">
            <label for="messageType">Message type</label>
            <select id="messageType" bind:value={messageType}>
              <option value="Promotional">Promotional</option>
              <option value="Transactional">Transactional</option>
              <option value="Service">Service</option>
            </select>
          </div>

          <div class="field full-span">
            <label for="description">Campaign description</label>
            <textarea
              id="description"
              bind:value={description}
              rows="4"
              placeholder="Briefly describe the purpose of this campaign."
            ></textarea>
          </div>
        </div>

      {:else if currentStep === 1}
        <div class="section-heading">
          <h2>Compose your message</h2>
          <p>Choose your sender, audience and message content.</p>
        </div>

        <div class="form-grid">
          <Input
            label="Sender ID"
            name="senderId"
            bind:value={senderId}
            placeholder="Enter approved sender ID"
            required
          />

          <div class="field">
            <label for="template">Message template</label>
            <select id="template" bind:value={template}>
              <option value="">Select a template</option>
              <option value="welcome">Welcome message</option>
              <option value="offer">Promotional offer</option>
              <option value="reminder">Reminder</option>
              <option value="custom">Custom message</option>
            </select>
          </div>

          <div class="field full-span">
            <label for="contactList">Contact list</label>
            <input
              id="contactList"
              bind:value={contactList}
              placeholder="Enter a contact list name"
            />
            <p class="field-hint">
              You can also upload a CSV or Excel contact file below.
            </p>
          </div>

          <div class="field full-span">
            <label for="contactFile">Upload contacts</label>
            <input
              id="contactFile"
              type="file"
              accept=".csv,.xlsx,.xls"
              onchange={handleFileUpload}
            />
            {#if uploadedFileName}
              <p class="field-hint">Selected file: {uploadedFileName}</p>
            {/if}
          </div>

          <Input
            label="Estimated audience"
            name="audienceCount"
            type="number"
            bind:value={audienceCount}
            placeholder="0"
            helperText="Enter the estimated number of recipients."
            mono
          />

          <div class="field">
            <label>Estimated credits</label>
            <div class="credit-value">{credits.toLocaleString()}</div>
            <p class="field-hint">Based on the estimated audience.</p>
          </div>

          <div class="field full-span">
            <label for="messageContent">Message content</label>
            <textarea
              id="messageContent"
              bind:value={messageContent}
              rows="6"
              maxlength="2000"
              placeholder="Type your campaign message here..."
            ></textarea>

            <div class="textarea-footer">
              <span class="field-hint">Keep your message clear and concise.</span>
              <span class="char-count">{messageLength}/2000</span>
            </div>
          </div>

          <div class="preview-card full-span">
            <div class="preview-header">
              <div>
                <h3>Message preview</h3>
                <p>Preview of your campaign message</p>
              </div>
              <span class="preview-channel">{channel}</span>
            </div>

            <div class="message-bubble">{previewText}</div>
          </div>
        </div>

      {:else}
        <div class="section-heading">
          <h2>Review and schedule</h2>
          <p>Check your campaign details and choose when it should run.</p>
        </div>

        <div class="summary-card">
          <h3>Campaign summary</h3>

          <div class="summary-grid">
            <div class="summary-item">
              <span>Campaign name</span>
              <strong>{campaignName || 'Not specified'}</strong>
            </div>

            <div class="summary-item">
              <span>Company</span>
              <strong>{companyName || 'Not specified'}</strong>
            </div>

            <div class="summary-item">
              <span>Channel</span>
              <strong>{channel}</strong>
            </div>

            <div class="summary-item">
              <span>Message type</span>
              <strong>{messageType}</strong>
            </div>

            <div class="summary-item">
              <span>Sender ID</span>
              <strong>{senderId || 'Not specified'}</strong>
            </div>

            <div class="summary-item">
              <span>Estimated audience</span>
              <strong>{credits.toLocaleString()}</strong>
            </div>

            <div class="summary-item">
              <span>Contact list</span>
              <strong>{contactList || 'Not specified'}</strong>
            </div>

            <div class="summary-item">
              <span>Estimated credits</span>
              <strong>{credits.toLocaleString()}</strong>
            </div>
          </div>
        </div>

        <div class="schedule-section">
          <h3>Schedule campaign</h3>

          <div class="form-grid">
            <div class="field">
              <label for="dateFrom">Start date</label>
              <input id="dateFrom" type="date" bind:value={dateFrom} />
            </div>

            <div class="field">
              <label for="dateTo">End date</label>
              <input
                id="dateTo"
                type="date"
                bind:value={dateTo}
                min={dateFrom}
              />
            </div>

            <div class="field">
              <label for="timeFrom">Start time</label>
              <input id="timeFrom" type="time" bind:value={timeFrom} />
            </div>

            <div class="field">
              <label for="timeTo">End time</label>
              <input id="timeTo" type="time" bind:value={timeTo} />
            </div>

            <div class="field">
              <label for="timeFormat">Time format preference</label>
              <select id="timeFormat" bind:value={timeFormat}>
                <option value="24">24-hour</option>
                <option value="12">12-hour</option>
              </select>
              <p class="field-hint">
                Display preference only; the browser controls the time input format.
              </p>
            </div>
          </div>
        </div>

        <div class="final-preview">
          <h3>Message content</h3>
          <p>{previewText}</p>
        </div>
      {/if}

      <div class="form-actions">
        {#if currentStep > 0}
          <Button variant="outline" onclick={previousStep}>
            Back
          </Button>
        {:else}
          <span></span>
        {/if}

        {#if currentStep < steps.length - 1}
          <Button variant="primary" onclick={nextStep}>
            Continue
          </Button>
        {:else}
          <Button variant="primary" onclick={submitCampaign}>
            {editingCampaignId ? 'Update Campaign' : 'Submit Campaign'}
          </Button>
        {/if}
      </div>
    </section>
  </div>
</AppShell>

<style>
  .page {
    width: 100%;
    max-width: var(--content-max-width);
    margin: 0 auto;
    padding: 28px;
  }

  .page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 28px;
  }

  .eyebrow {
    margin: 0 0 8px;
    color: var(--primary);
    font-size: var(--text-xs);
    font-weight: var(--font-semibold);
    letter-spacing: var(--tracking-wide);
  }

  h1 {
    margin: 0;
    font-size: var(--text-3xl);
  }

  .subtitle,
  .section-heading p,
  .preview-header p {
    margin: 8px 0 0;
    color: var(--ink-muted);
    font-size: var(--text-sm);
  }

  .stepper-wrap {
    margin-bottom: 24px;
    padding: 20px;
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    background: var(--surface-100);
  }

  .feedback {
    margin-bottom: 18px;
    padding: 12px 14px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-md);
    background: var(--surface-200);
    color: var(--ink);
    font-size: var(--text-sm);
  }

  .form-card {
    padding: 28px;
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    background: var(--surface-100);
  }

  .section-heading {
    margin-bottom: 24px;
  }

  .section-heading h2 {
    margin: 0;
    font-size: var(--text-xl);
  }

  .form-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 22px;
  }

  .field {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 7px;
  }

  .field label {
    color: var(--ink);
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
  }

  .field input,
  .field select,
  .field textarea {
    width: 100%;
    min-height: 42px;
    padding: 10px 12px;
    border: 1px solid var(--line-strong);
    border-radius: var(--radius-md);
    outline: none;
    background: var(--surface-100);
    color: var(--ink);
    font: inherit;
    font-size: var(--text-base);
  }

  .field textarea {
    min-height: 110px;
    resize: vertical;
  }

  .field input:focus,
  .field select:focus,
  .field textarea:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 2px color-mix(in srgb, var(--primary) 15%, transparent);
  }

  .field input[type="file"] {
    padding: 8px;
  }

  .full-span {
    grid-column: 1 / -1;
  }

  .field-hint {
    margin: 0;
    color: var(--ink-muted);
    font-size: var(--text-xs);
  }

  .credit-value {
    display: flex;
    min-height: 42px;
    align-items: center;
    padding: 0 12px;
    border: 1px solid var(--line);
    border-radius: var(--radius-md);
    background: var(--surface-200);
    font-family: var(--font-mono);
    font-weight: var(--font-medium);
  }

  .textarea-footer {
    display: flex;
    justify-content: space-between;
    gap: 12px;
  }

  .char-count {
    color: var(--ink-muted);
    font-family: var(--font-mono);
    font-size: var(--text-xs);
  }

  .preview-card,
  .summary-card,
  .final-preview {
    padding: 20px;
    border: 1px solid var(--line);
    border-radius: var(--radius-lg);
    background: var(--surface-200);
  }

  .preview-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 18px;
  }

  .preview-header h3,
  .summary-card h3,
  .schedule-section h3,
  .final-preview h3 {
    margin: 0;
    font-size: var(--text-lg);
  }

  .preview-channel {
    padding: 5px 10px;
    border: 1px solid var(--line-strong);
    border-radius: 999px;
    color: var(--ink-muted);
    font-size: var(--text-xs);
  }

  .message-bubble {
    max-width: 85%;
    padding: 14px 16px;
    border: 1px solid var(--line);
    border-radius: 4px 14px 14px 14px;
    background: var(--surface-100);
    color: var(--ink);
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .summary-card {
    margin-bottom: 28px;
  }

 
  .summary-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
    margin-top: 20px;
  }

  .summary-item {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 6px;
  }

  .summary-item span {
    color: var(--ink-muted);
    font-size: var(--text-xs);
  }

  .summary-item strong {
    overflow-wrap: anywhere;
    font-size: var(--text-sm);
    font-weight: var(--font-medium);
  }

  .schedule-section {
    margin-bottom: 28px;
  }

  .schedule-section h3 {
    margin-bottom: 18px;
  }

  .final-preview {
    margin-top: 24px;
  }

  .final-preview p {
    margin: 12px 0 0;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
  }

  .form-actions {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    margin-top: 28px;
    padding-top: 22px;
    border-top: 1px solid var(--line);
  }

  @media (max-width: 700px) {
    .page {
      padding: 18px;
    }

    .page-header {
      align-items: flex-start;
    }

    .form-card {
      padding: 20px;
    }

    .form-grid,
    .summary-grid {
      grid-template-columns: 1fr;
    }

    .full-span {
      grid-column: auto;
    }

    .message-bubble {
      max-width: 100%;
    }
  }
</style>