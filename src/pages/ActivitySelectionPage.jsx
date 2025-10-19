import React, { useState, useEffect, useCallback } from 'react';
import { Play, Pause, SkipBack, SkipForward, Square, RotateCcw } from 'lucide-react';

const ActivitySelectionPage = () => {
  const [activities, setActivities] = useState([]);
  const [inputText, setInputText] = useState('[(1,4),(3,5),(0,6),(5,7),(3,9),(5,9),(6,10),(8,11),(8,12),(2,14),(12,16)]');
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animationSpeed, setAnimationSpeed] = useState(1000);
  const [selectedActivities, setSelectedActivities] = useState([]);
  const [stepLog, setStepLog] = useState([]);
  const [sortedActivities, setSortedActivities] = useState([]);

  // Sample datasets
  const sampleData = {
    basic: '[(1,4),(3,5),(0,6),(5,7),(3,9),(5,9),(6,10),(8,11),(8,12),(2,14),(12,16)]',
    simple: '[(1,3),(2,4),(3,5),(4,6)]',
    complex: '[(0,2),(1,3),(2,4),(1,4),(3,5),(4,6),(5,7),(6,8),(7,9),(8,10)]',
    overlapping: '[(1,5),(2,3),(4,7),(6,8),(7,9)]'
  };

  // Parse input activities
  const parseActivities = (text) => {
    try {
      const matches = text.match(/\(\s*(\d+)\s*,\s*(\d+)\s*\)/g);
      if (!matches) return [];
      
      return matches.map((match, index) => {
        const [, start, finish] = match.match(/\(\s*(\d+)\s*,\s*(\d+)\s*\)/);
        return {
          id: index,
          start: parseInt(start),
          finish: parseInt(finish),
          name: `A${index + 1}`
        };
      }).filter(activity => activity.start < activity.finish);
    } catch (error) {
      return [];
    }
  };

  // Activity Selection Algorithm implementation
  const activitySelection = (activities) => {
    const sorted = [...activities].sort((a, b) => a.finish - b.finish);
    const steps = [];
    const selected = [];
    let lastSelected = -1;

    steps.push({
      type: 'start',
      message: 'Starting Activity Selection Algorithm',
      currentActivity: null,
      selected: [],
      rejected: [],
      lastFinish: -1
    });

    for (let i = 0; i < sorted.length; i++) {
      const current = sorted[i];
      const compatible = lastSelected === -1 || current.start >= sorted[lastSelected].finish;
      
      if (compatible) {
        selected.push(current.id);
        steps.push({
          type: 'select',
          message: `Selected ${current.name} (${current.start}, ${current.finish}) - Compatible with previous selection`,
          currentActivity: current.id,
          selected: [...selected],
          rejected: [],
          lastFinish: current.finish
        });
        lastSelected = i;
      } else {
        steps.push({
          type: 'reject',
          message: `Rejected ${current.name} (${current.start}, ${current.finish}) - Conflicts with last selected activity (finishes at ${sorted[lastSelected].finish})`,
          currentActivity: current.id,
          selected: [...selected],
          rejected: [current.id],
          lastFinish: sorted[lastSelected].finish
        });
      }
    }

    steps.push({
      type: 'complete',
      message: `Algorithm complete! Selected ${selected.length} activities: ${selected.map(id => activities.find(a => a.id === id).name).join(', ')}`,
      currentActivity: null,
      selected: [...selected],
      rejected: [],
      lastFinish: -1
    });

    return { steps, selected, sorted };
  };

  // Initialize simulation
  const initializeSimulation = useCallback(() => {
    const parsedActivities = parseActivities(inputText);
    if (parsedActivities.length === 0) return;

    setActivities(parsedActivities);
    const result = activitySelection(parsedActivities);
    setStepLog(result.steps);
    setSortedActivities(result.sorted);
    setCurrentStep(0);
    setSelectedActivities([]);
    setIsPlaying(false);
  }, [inputText]);

  // Animation control
  useEffect(() => {
    let interval;
    if (isPlaying && currentStep < stepLog.length - 1) {
      interval = setInterval(() => {
        setCurrentStep(prev => prev + 1);
      }, animationSpeed);
    } else if (currentStep >= stepLog.length - 1) {
      setIsPlaying(false);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, stepLog.length, animationSpeed]);

  // Update selected activities based on current step
  useEffect(() => {
    if (stepLog[currentStep]) {
      setSelectedActivities(stepLog[currentStep].selected);
    }
  }, [currentStep, stepLog]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === 'Space') {
        e.preventDefault();
        setIsPlaying(!isPlaying);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        if (currentStep < stepLog.length - 1) {
          setCurrentStep(currentStep + 1);
        }
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        if (currentStep > 0) {
          setCurrentStep(currentStep - 1);
        }
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [isPlaying, currentStep, stepLog.length]);

  // Initialize on mount
  useEffect(() => {
    initializeSimulation();
  }, [initializeSimulation]);

  // Timeline visualization
  const renderTimeline = () => {
    if (activities.length === 0) return null;

    const maxTime = Math.max(...activities.map(a => a.finish));
    const minTime = Math.min(...activities.map(a => a.start));
    const timeRange = maxTime - minTime;
    const currentStepData = stepLog[currentStep];

    return (
      <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Timeline Visualization</h2>
        
        {/* Time axis */}
        <div className="relative mb-8">
          <div className="flex justify-between text-sm text-gray-600 mb-3 font-medium">
            {Array.from({ length: Math.min(11, maxTime + 1) }, (_, i) => (
              <span key={i} className="bg-gray-100 px-2 py-1 rounded">
                {minTime + Math.floor((i * timeRange) / 10)}
              </span>
            ))}
          </div>
          <div className="h-2 bg-gray-300 rounded-full"></div>
        </div>

        {/* Activities */}
        <div className="space-y-6 mb-6">
          {activities.map((activity, index) => {
            const isSelected = selectedActivities.includes(activity.id);
            const isCurrent = currentStepData?.currentActivity === activity.id;
            const isRejected = currentStepData?.rejected?.includes(activity.id);
            
            let bgColor = 'bg-gray-400';
            let textColor = 'text-white';
            let borderColor = 'border-gray-400';
            
            if (isSelected) {
              bgColor = 'bg-emerald-500';
              borderColor = 'border-emerald-600';
            } else if (isCurrent) {
              bgColor = 'bg-blue-500';
              borderColor = 'border-blue-600';
            } else if (isRejected) {
              bgColor = 'bg-red-500';
              borderColor = 'border-red-600';
            }

            const left = ((activity.start - minTime) / timeRange) * 100;
            const width = ((activity.finish - activity.start) / timeRange) * 100;

            return (
              <div key={activity.id} className="relative pb-6">
                <div className="relative h-10 bg-gray-50 rounded-lg border">
                  <div
                    className={`absolute h-full ${bgColor} ${textColor} ${borderColor} border-2 rounded-lg flex items-center justify-center font-bold text-sm transition-all duration-500 shadow-md`}
                    style={{
                      left: `${left}%`,
                      width: `${width}%`,
                      minWidth: '80px'
                    }}
                  >
                    {activity.name}
                  </div>
                </div>
                <div className="absolute left-2 top-12 text-xs text-gray-600 font-medium">
                  ({activity.start}, {activity.finish})
                </div>
              </div>
            );
          })}
        </div>
        {/* Legend */}
        <div className="p-4 bg-gray-50 rounded-lg">
          <h3 className="font-semibold text-gray-700 mb-3">Legend</h3>
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-emerald-500 border-2 border-emerald-600 rounded"></div>
              <span className="font-medium">Selected Activities</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-blue-500 border-2 border-blue-600 rounded"></div>
              <span className="font-medium">Current Activity</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-red-500 border-2 border-red-600 rounded"></div>
              <span className="font-medium">Rejected Activity</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 bg-gray-400 border-2 border-gray-400 rounded"></div>
              <span className="font-medium">Not Processed</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 bg-gray-50">
      {/* Header */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Activity Selection Problem</h1>
        <p className="text-xl text-gray-600">Visualize the greedy algorithm for optimal activity selection with step-by-step animation and complexity analysis</p>
      </div>

      {/* Theory & Algorithm Section */}
      <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Theory & Algorithm</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-gray-700 mb-3">Problem Description</h3>
              <p className="text-gray-600 leading-relaxed">
                Given n activities with start and finish times, select the maximum number of activities 
                that don't overlap. The greedy approach works by always picking the activity that finishes 
                earliest among the remaining compatible activities.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-bold text-gray-700 mb-3">Why Greedy Works</h3>
              <p className="text-gray-600 leading-relaxed">
                Choosing the earliest finishing activity leaves maximum room for future selections. 
                This optimal substructure property can be proven through exchange argument, demonstrating 
                that the greedy choice leads to an optimal solution.
              </p>
            </div>
          </div>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-bold text-gray-700 mb-3">Algorithm Pseudocode</h3>
              <div className="bg-gray-100 p-4 rounded-lg font-mono text-sm border">
                <pre className="text-gray-800">{`ACTIVITY-SELECTOR(s, f):
1. Sort activities by finish time f[i]
2. selected = [1]  // Select first activity
3. j = 1          // Last selected activity
4. for i = 2 to n:
5.   if s[i] >= f[j]:  // Compatible check
6.     selected.add(i)
7.     j = i
8. return selected`}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Complexity Analysis Section */}
      <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Complexity Analysis</h2>
        
        <div className="space-y-4">
          <div className="p-4 bg-red-50 border-l-4 border-red-400 rounded-lg">
            <p className="text-gray-700"><span className="font-bold text-red-700">Case 1:</span> When the provided list of activities is already sorted by finish time, then no need for sorting it again. Therefore, Time Complexity in such a case will be <span className="font-bold">O(n)</span>.</p>
          </div>
          <div className="p-4 bg-red-50 border-l-4 border-red-400 rounded-lg">
            <p className="text-gray-700"><span className="font-bold text-red-700">Case 2:</span> When the provided list of activities is not sorted, then we will have to either write a sort() function from scratch or we can use the in-built Standard Template Library function. Therefore, Time Complexity, in this case, will be <span className="font-bold">O(nlogn)</span>.</p>
          </div>
          <div className="p-4 bg-blue-50 border-l-4 border-blue-400 rounded-lg">
            <p className="text-gray-700"><span className="font-bold text-blue-700">Space Complexity:</span> O(1), Since no Auxiliary space is required.</p>
          </div>
        </div>
      </div>

      {/* Activity Input Section */}
      <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Activity Input</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-lg font-semibold text-gray-700 mb-3">
              Activities (format: [(start,finish),(start,finish),...])
            </label>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full p-4 border-2 border-gray-300 rounded-lg font-mono text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              rows={4}
              placeholder="[(1,4),(3,5),(0,6),(5,7)]"
            />
          </div>
          
          <div className="flex flex-wrap gap-3">
            <button
              onClick={initializeSimulation}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold transition-colors shadow-md"
            >
              Load Activities
            </button>
            
            {Object.entries(sampleData).map(([name, data]) => (
              <button
                key={name}
                onClick={() => {
                  setInputText(data);
                  setTimeout(initializeSimulation, 100);
                }}
                className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium capitalize transition-colors"
              >
                {name} Example
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Simulation Controls */}
      {activities.length > 0 && (
        <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Simulation Controls</h2>
          
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <button
              onClick={() => setCurrentStep(0)}
              className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg flex items-center gap-2 font-medium transition-colors"
            >
              <RotateCcw size={18} />
              Reset
            </button>
            
            <button
              onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
              disabled={currentStep === 0}
              className="px-4 py-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg flex items-center gap-2 font-medium transition-colors"
            >
              <SkipBack size={18} />
              Step Back
            </button>
            
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              disabled={currentStep >= stepLog.length - 1}
              className="px-6 py-2 bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg flex items-center gap-2 font-semibold transition-colors shadow-md"
            >
              {isPlaying ? <Pause size={18} /> : <Play size={18} />}
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            
            <button
              onClick={() => setCurrentStep(Math.min(stepLog.length - 1, currentStep + 1))}
              disabled={currentStep >= stepLog.length - 1}
              className="px-4 py-2 bg-purple-500 hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-lg flex items-center gap-2 font-medium transition-colors"
            >
              Step Forward
              <SkipForward size={18} />
            </button>
            
            <div className="flex items-center gap-3 ml-6 p-3 bg-gray-100 rounded-lg">
              <label className="font-medium text-gray-700">Animation Speed:</label>
              <input
                type="range"
                min="200"
                max="2000"
                step="200"
                value={animationSpeed}
                onChange={(e) => setAnimationSpeed(parseInt(e.target.value))}
                className="w-32"
              />
              <span className="font-bold text-blue-600 min-w-[30px]">{(2000 - animationSpeed) / 200 + 1}x</span>
            </div>
          </div>
          
          <div className="text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
            <strong>Step {currentStep + 1} of {stepLog.length}</strong> | 
            Keyboard shortcuts: <kbd className="px-2 py-1 bg-gray-200 rounded">Space</kbd> (play/pause), 
            <kbd className="px-2 py-1 bg-gray-200 rounded">←</kbd> <kbd className="px-2 py-1 bg-gray-200 rounded">→</kbd> (step navigation)
          </div>
        </div>
      )}

      {/* Timeline Visualization */}
      {activities.length > 0 && renderTimeline()}

      {/* Activities Table and Step Log */}
      {activities.length > 0 && (
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Activities Table */}
          <div className="lg:col-span-2 bg-white border-2 border-gray-200 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Activities (Sorted by Finish Time)</h2>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left p-4 font-bold text-gray-700">Activity Name</th>
                    <th className="text-left p-4 font-bold text-gray-700">Start Time</th>
                    <th className="text-left p-4 font-bold text-gray-700">Finish Time</th>
                    <th className="text-left p-4 font-bold text-gray-700">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {sortedActivities.map((activity) => {
                    const isSelected = selectedActivities.includes(activity.id);
                    const isCurrent = stepLog[currentStep]?.currentActivity === activity.id;
                    const isRejected = stepLog[currentStep]?.rejected?.includes(activity.id);
                    
                    let statusText = 'Pending';
                    let statusColor = 'text-gray-500';
                    let rowBg = 'bg-white';
                    
                    if (isSelected) {
                      statusText = 'Selected ✓';
                      statusColor = 'text-emerald-600 font-bold';
                      rowBg = 'bg-emerald-50';
                    } else if (isCurrent) {
                      statusText = 'Current →';
                      statusColor = 'text-blue-600 font-bold';
                      rowBg = 'bg-blue-50';
                    } else if (isRejected) {
                      statusText = 'Rejected ✗';
                      statusColor = 'text-red-600 font-bold';
                      rowBg = 'bg-red-50';
                    }
                    
                    return (
                      <tr key={activity.id} className={`border-b border-gray-100 ${rowBg} transition-colors`}>
                        <td className="p-4 font-bold text-gray-800">{activity.name}</td>
                        <td className="p-4 text-gray-700">{activity.start}</td>
                        <td className="p-4 text-gray-700">{activity.finish}</td>
                        <td className={`p-4 ${statusColor}`}>{statusText}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
          
          {/* Step Log */}
          <div className="bg-white border-2 border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Step Log</h2>
            
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {stepLog.map((step, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg text-sm border-2 transition-all ${
                    index === currentStep
                      ? 'bg-blue-100 border-blue-400 shadow-md'
                      : index < currentStep
                      ? 'bg-green-50 border-green-200'
                      : 'bg-gray-50 border-gray-200'
                  }`}
                >
                  <div className="font-bold mb-2 text-gray-800">
                    Step {index + 1}
                    {index === currentStep && <span className="ml-2 text-blue-600">← Current</span>}
                  </div>
                  <div className={`leading-relaxed ${index <= currentStep ? 'text-gray-700' : 'text-gray-400'}`}>
                    {step.message}
                  </div>
                </div>
              ))}
            </div>
            
            {stepLog[currentStep] && (
              <div className="mt-6 p-4 bg-gray-100 rounded-lg border">
                <h3 className="font-bold text-gray-800 mb-2">Current Status</h3>
                <div className="text-sm text-gray-700">
                  <strong>Selected Activities:</strong> {selectedActivities.length}
                  {selectedActivities.length > 0 && (
                    <div className="mt-2 text-xs">
                      {selectedActivities.map(id => {
                        const activity = activities.find(a => a.id === id);
                        return activity ? `${activity.name} (${activity.start},${activity.finish})` : '';
                      }).join(', ')}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Real-Life Application Section */}
      <div className="bg-white border-2 border-gray-200 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Real-Life Application</h2>
        
        <div className="space-y-6">
          <div>
            <p className="text-gray-700 leading-relaxed mb-4">
              The Activity Selection algorithm is fundamental in scheduling and resource allocation tasks. 
              This greedy approach helps maximize resource utilization by selecting the maximum number of 
              non-conflicting activities, ensuring optimal use of limited resources.
            </p>
            
            <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Real-World Example</h3>
              <p className="text-gray-700 leading-relaxed">
                <strong>Scheduling & Resource Allocation:</strong> Activity Selection is used in real-life scenarios 
                such as scheduling meetings in a conference room, allocating classrooms for lectures, or assigning 
                CPU jobs in an operating system — all while avoiding time conflicts. The algorithm ensures maximum 
                utilization of the shared resource by selecting the optimal set of non-overlapping activities.
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Visual Example: Conference Room Scheduling</h3>
            
            <div className="bg-gradient-to-br from-green-50 to-blue-50 p-6 rounded-lg border-2 border-green-200">
              <p className="text-sm text-gray-600 mb-4 font-medium">
                Example: Scheduling meetings in a single conference room
              </p>
              
              {/* Timeline visualization */}
              <div className="bg-white p-6 rounded-lg border-2 border-gray-200 mb-4">
                <div className="text-sm font-bold text-gray-700 mb-4">Available Meeting Requests:</div>
                
                {/* Time axis */}
                <div className="flex justify-between text-xs text-gray-500 mb-2 px-2">
                  <span>9 AM</span>
                  <span>10 AM</span>
                  <span>11 AM</span>
                  <span>12 PM</span>
                  <span>1 PM</span>
                  <span>2 PM</span>
                  <span>3 PM</span>
                </div>
                <div className="h-1 bg-gray-300 rounded-full mb-6"></div>

                {/* Meeting requests */}
                <div className="space-y-3">
                  {/* Meeting A - Selected */}
                  <div className="relative h-10">
                    <div className="absolute left-0 w-1/4 h-full bg-emerald-500 rounded-lg flex items-center justify-center text-white text-xs font-bold border-2 border-emerald-600 shadow-md">
                      Meeting A (9-10)
                    </div>
                    <div className="absolute right-0 text-xs text-emerald-600 font-bold flex items-center h-full">✓ Selected</div>
                  </div>

                  {/* Meeting B - Rejected (overlaps with A) */}
                  <div className="relative h-10">
                    <div className="absolute left-[12%] w-1/3 h-full bg-red-300 rounded-lg flex items-center justify-center text-white text-xs font-bold border-2 border-red-400 opacity-60">
                      Meeting B (9:30-11)
                    </div>
                    <div className="absolute right-0 text-xs text-red-600 font-bold flex items-center h-full">✗ Conflicts</div>
                  </div>

                  {/* Meeting C - Selected */}
                  <div className="relative h-10">
                    <div className="absolute left-[33%] w-1/6 h-full bg-emerald-500 rounded-lg flex items-center justify-center text-white text-xs font-bold border-2 border-emerald-600 shadow-md">
                      Meeting C (11-12)
                    </div>
                    <div className="absolute right-0 text-xs text-emerald-600 font-bold flex items-center h-full">✓ Selected</div>
                  </div>

                  {/* Meeting D - Rejected (overlaps with C) */}
                  <div className="relative h-10">
                    <div className="absolute left-[41%] w-1/4 h-full bg-red-300 rounded-lg flex items-center justify-center text-white text-xs font-bold border-2 border-red-400 opacity-60">
                      Meeting D (11:30-1)
                    </div>
                    <div className="absolute right-0 text-xs text-red-600 font-bold flex items-center h-full">✗ Conflicts</div>
                  </div>

                  {/* Meeting E - Selected */}
                  <div className="relative h-10">
                    <div className="absolute left-[50%] w-1/6 h-full bg-emerald-500 rounded-lg flex items-center justify-center text-white text-xs font-bold border-2 border-emerald-600 shadow-md">
                      Meeting E (12-1)
                    </div>
                    <div className="absolute right-0 text-xs text-emerald-600 font-bold flex items-center h-full">✓ Selected</div>
                  </div>

                  {/* Meeting F - Selected */}
                  <div className="relative h-10">
                    <div className="absolute left-[66%] w-1/4 h-full bg-emerald-500 rounded-lg flex items-center justify-center text-white text-xs font-bold border-2 border-emerald-600 shadow-md">
                      Meeting F (1-2:30)
                    </div>
                    <div className="absolute right-0 text-xs text-emerald-600 font-bold flex items-center h-full">✓ Selected</div>
                  </div>
                </div>
              </div>

              {/* Result Summary */}
              <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg border-2 border-green-400">
                <div className="text-center">
                  <div className="text-sm font-bold text-gray-700 mb-2">Optimal Schedule Result</div>
                  <div className="text-2xl font-bold text-green-600 mb-2">4 Meetings Scheduled</div>
                  <div className="text-sm text-gray-700">
                    Selected: Meeting A, C, E, F (no time conflicts)
                  </div>
                  <div className="text-xs text-gray-600 mt-2">
                    Maximum utilization of conference room achieved!
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 text-sm text-gray-600 bg-gray-50 p-4 rounded-lg">
              <strong>Key Insight:</strong> By selecting activities that finish earliest, we leave maximum time 
              available for future activities. This greedy choice guarantees an optimal solution for maximizing 
              the number of non-overlapping activities.
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Other Applications</h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold mt-1">•</span>
                <span><strong>Classroom Scheduling:</strong> Allocating classrooms for lectures while avoiding conflicts</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold mt-1">•</span>
                <span><strong>CPU Job Scheduling:</strong> Assigning processor time to jobs in operating systems</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold mt-1">•</span>
                <span><strong>Event Planning:</strong> Scheduling events in venues with limited availability</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold mt-1">•</span>
                <span><strong>Resource Allocation:</strong> Assigning shared resources (machines, equipment) to tasks</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-600 font-bold mt-1">•</span>
                <span><strong>Interview Scheduling:</strong> Maximizing number of interviews in a single day</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivitySelectionPage;